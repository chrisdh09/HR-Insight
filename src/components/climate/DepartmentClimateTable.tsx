import { Loader2, Download } from 'lucide-react';
import { cn } from '../../lib/utils';

interface DepartmentClimateTableProps {
  departmentClimate: any[];
  isDownloading: boolean;
  onDownload: () => void;
}

export default function DepartmentClimateTable({ 
  departmentClimate, 
  isDownloading, 
  onDownload 
}: DepartmentClimateTableProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
         <h4 className="font-bold text-slate-800 text-sm">Clima por Departamento</h4>
         <button 
           onClick={onDownload}
           disabled={isDownloading}
           className={cn(
             "text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-2",
             isDownloading ? "text-emerald-500" : "text-slate-400 hover:text-slate-600"
           )}
         >
           {isDownloading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Download className="w-3 h-3" />}
           {isDownloading ? 'Generando...' : 'Descargar Reporte'}
         </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50">
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center w-20">Rango</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Área</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Score</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Tendencia</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Estado Sugerido</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium">
            {departmentClimate.map((item, idx) => (
              <tr key={item.dept} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-4 text-center font-bold text-slate-300 text-xs">{idx + 1}</td>
                <td className="px-6 py-4 text-sm font-bold text-slate-700">{item.dept}</td>
                <td className="px-6 py-4 text-center font-bold text-slate-800">{item.score}</td>
                <td className={cn(
                  "px-6 py-4 text-center text-xs font-bold",
                  item.trend.startsWith('+') ? "text-emerald-600" : item.trend === '0.0' ? "text-slate-400" : "text-rose-500"
                )}>
                  {item.trend}
                </td>
                <td className="px-6 py-4">
                   <span className={cn(
                     "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest",
                     item.status === 'optimal' ? "bg-emerald-50 text-emerald-700" : 
                     item.status === 'high' ? "bg-indigo-50 text-indigo-700" : "bg-amber-50 text-amber-700"
                   )}>
                     {item.status}
                   </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
