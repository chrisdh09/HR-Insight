import { Search, CheckCircle2 } from 'lucide-react';
import { cn } from '../../lib/utils';

interface PerformanceMemberTableProps {
  employees: any[];
  onSelectEmployee: (id: string) => void;
}

export default function PerformanceMemberTable({ 
  employees, 
  onSelectEmployee 
}: PerformanceMemberTableProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-8 border-b border-slate-100 flex items-center justify-between">
         <div className="flex items-center gap-8">
            <h4 className="font-bold text-slate-800 text-sm tracking-tight uppercase tracking-wider">Métricas de Miembros</h4>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-[9px] font-bold text-slate-400">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-sm shadow-emerald-200"></div>
                 COMPLETADO
              </div>
              <div className="flex items-center gap-2 text-[9px] font-bold text-slate-400">
                 <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                 PENDIENTE
              </div>
            </div>
         </div>
         <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Búsqueda estratégica..." className="pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 w-64 bg-slate-50 border-none" />
         </div>
      </div>
      <div className="overflow-x-auto">
         <table className="w-full text-left">
            <thead>
               <tr className="bg-slate-50/50">
                  <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]">Colaborador</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]">Área</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] text-center">Estatus</th>
                  <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] text-center">Score Relativo</th>
                  <th className="px-8 py-4"></th>
               </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
               {employees.map((e) => (
                 <tr key={e.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-5 flex items-center gap-4">
                       <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400 border border-slate-200 group-hover:bg-white group-hover:text-emerald-500 transition-colors">
                          {e.name.charAt(0)}
                       </div>
                       <div>
                          <p className="text-sm font-bold text-slate-800 group-hover:text-emerald-700 transition-colors">{e.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{e.role}</p>
                       </div>
                    </td>
                    <td className="px-8 py-5 text-xs text-slate-600 font-bold">
                       <span className="bg-slate-100 px-2 py-0.5 rounded text-[10px] uppercase tracking-widest">{e.department}</span>
                    </td>
                    <td className="px-8 py-5 text-center">
                       <div className="inline-flex items-center justify-center">
                          {e.status === 'completed' ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                          ) : (
                             <div className="w-5 h-5 rounded-full border-2 border-slate-100"></div>
                          )}
                       </div>
                    </td>
                    <td className="px-8 py-5 text-center">
                       <span className={cn(
                         "text-sm font-mono font-bold px-2 py-1 rounded-lg",
                         e.performance >= 90 ? "bg-emerald-50 text-emerald-600" : 
                         e.performance >= 80 ? "bg-indigo-50 text-indigo-600" : "bg-rose-50 text-rose-600"
                       )}>{e.performance}%</span>
                    </td>
                    <td className="px-8 py-5 text-right">
                       <button 
                         onClick={() => onSelectEmployee(e.id)}
                         className="px-6 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-lg active:scale-95"
                       >
                         {e.status === 'completed' ? 'Editar' : 'Evaluar'}
                       </button>
                    </td>
                 </tr>
               ))}
            </tbody>
         </table>
      </div>
    </div>
  );
}
