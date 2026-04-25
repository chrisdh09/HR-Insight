import { TrendingUp, ShieldAlert, BookOpen } from 'lucide-react';
import { Employee } from '../../types';

interface CompetencyAnalysisProps {
  employee: Employee;
}

export default function CompetencyAnalysis({ employee }: CompetencyAnalysisProps) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
      <div>
        <h5 className="text-[11px] font-black text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-emerald-500" />
          Análisis de Desempeño
        </h5>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500">Consistencia</span>
              <span className="text-xs font-bold text-slate-800">Alta</span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 w-[95%]"></div>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500">Proactividad</span>
              <span className="text-xs font-bold text-slate-800">Media</span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 w-[70%]"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-100">
        <h5 className="text-[11px] font-black text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-indigo-500" />
          Áreas de Mejora
        </h5>
        <div className="flex flex-wrap gap-2">
          {employee.areasOfImprovement.map((area, i) => (
            <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-[10px] font-bold border border-indigo-100">
              {area}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-6 border-t border-slate-100">
        <h5 className="text-[11px] font-black text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-emerald-500" />
          Competencias Clave
        </h5>
        <div className="flex flex-wrap gap-2">
          {employee.skills.map((skill, i) => (
            <span key={i} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-[10px] font-bold border border-emerald-100">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
