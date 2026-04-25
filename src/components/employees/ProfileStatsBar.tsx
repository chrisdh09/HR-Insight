import { TrendingUp, Zap, ShieldAlert } from 'lucide-react';
import { Employee } from '../../types';
import { cn } from '../../lib/utils';

interface ProfileStatsBarProps {
  employee: Employee;
}

export default function ProfileStatsBar({ employee }: ProfileStatsBarProps) {
  return (
    <div className="bg-slate-50 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
      <div className="p-4 flex items-center justify-center gap-4">
        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
          <TrendingUp className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Desempeño Actual</p>
          <p className="text-lg font-black text-slate-800">{employee.performance}%</p>
        </div>
      </div>
      <div className="p-4 flex items-center justify-center gap-4">
        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
          <Zap className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Skills Validados</p>
          <p className="text-lg font-black text-slate-800">{employee.skills.length} Áreas</p>
        </div>
      </div>
      <div className="p-4 flex items-center justify-center gap-4">
        <div className={cn(
          "w-10 h-10 rounded-full flex items-center justify-center",
          employee.riskLevel === 'low' ? "bg-emerald-100 text-emerald-600" : 
          employee.riskLevel === 'medium' ? "bg-amber-100 text-amber-600" : "bg-rose-100 text-rose-600"
        )}>
          <ShieldAlert className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nivel de Riesgo</p>
          <p className={cn(
            "text-lg font-black uppercase tracking-tight",
            employee.riskLevel === 'low' ? "text-emerald-600" : 
            employee.riskLevel === 'medium' ? "text-amber-600" : "text-rose-600"
          )}>
            {employee.riskLevel === 'low' ? 'Bajo' : 
             employee.riskLevel === 'medium' ? 'Medio' : 'Alto'}
          </p>
        </div>
      </div>
    </div>
  );
}
