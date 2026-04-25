import { ShieldAlert } from 'lucide-react';
import { Employee } from '../../types';
import { cn } from '../../lib/utils';

interface RetentionRiskProps {
  employee: Employee;
}

export default function RetentionRisk({ employee }: RetentionRiskProps) {
  return (
    <div className={cn(
      "p-6 rounded-2xl border-l-8 shadow-sm space-y-4",
      employee.riskLevel === 'low' ? "bg-emerald-50/50 border-emerald-500" : 
      employee.riskLevel === 'medium' ? "bg-amber-50/50 border-amber-500" : "bg-rose-50 border-rose-500"
    )}>
      <div className="flex items-center justify-between">
        <h5 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">Alerta de Talento</h5>
        <ShieldAlert className={cn(
          "w-5 h-5",
          employee.riskLevel === 'low' ? "text-emerald-500" : 
          employee.riskLevel === 'medium' ? "text-amber-500" : "text-rose-500"
        )} />
      </div>
      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Nivel de Riesgo</p>
        <p className={cn(
          "text-xl font-black uppercase tracking-tighter",
          employee.riskLevel === 'low' ? "text-emerald-600" : 
          employee.riskLevel === 'medium' ? "text-amber-600" : "text-rose-600"
        )}>
          {employee.riskLevel === 'low' ? 'Retención Óptima' : 
           employee.riskLevel === 'medium' ? 'Atención Moderada' : 'Riesgo de Fuga Crítico'}
        </p>
      </div>
      <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
        {employee.riskLevel === 'low' ? 
          'Los indicadores de clima y feedback 360 muestran un alto compromiso con la cultura organizacional.' :
          'Se detectan señales tempranas de desmotivación vinculadas a la carga laboral reciente.'}
      </p>
      <button className="w-full py-2 bg-white text-slate-800 border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm">
        Plan de Retención
      </button>
    </div>
  );
}
