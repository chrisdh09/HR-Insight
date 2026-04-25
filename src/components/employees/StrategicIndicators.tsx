import { TrendingUp, AlertTriangle, Target, Briefcase } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StrategicIndicatorsProps {
  performance: number;
  riskLevel: 'low' | 'medium' | 'high';
  areasOfImprovement: string[];
}

export default function StrategicIndicators({ 
  performance, 
  riskLevel, 
  areasOfImprovement 
}: StrategicIndicatorsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between h-40">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Rendimiento Técnico</p>
          <div className="p-2 bg-emerald-50 rounded-xl">
             <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
        </div>
        <div>
          <div className="flex items-end gap-2">
            <h3 className="text-4xl font-bold text-slate-800 tracking-tighter">{performance}%</h3>
            <span className="text-emerald-600 font-bold text-[10px] mb-2 uppercase tracking-wider bg-emerald-50 px-1.5 py-0.5 rounded">Excepcional</span>
          </div>
          <p className="text-[10px] text-slate-400 font-medium italic mt-1">Percentil 95 del equipo de Ingeniería</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between h-40">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nivel de Riesgo</p>
          <div className={cn(
            "p-2 rounded-xl",
            riskLevel === 'high' ? "bg-rose-50" : riskLevel === 'medium' ? "bg-amber-50" : "bg-emerald-50"
          )}>
             <AlertTriangle className={cn(
               "w-4 h-4",
               riskLevel === 'high' ? "text-rose-600" : riskLevel === 'medium' ? "text-amber-600" : "text-emerald-600"
             )} />
          </div>
        </div>
        <div>
          <div className="flex items-end gap-2">
            <h3 className="text-4xl font-bold text-slate-800 tracking-tighter uppercase">{riskLevel === 'low' ? 'Bajo' : riskLevel === 'medium' ? 'Medio' : 'Alto'}</h3>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">Basado en clima, carga y feedback reciente.</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between h-40">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Foco de Mejora</p>
          <div className="p-2 bg-indigo-50 rounded-xl">
             <Target className="w-4 h-4 text-indigo-600" />
          </div>
        </div>
        <div className="space-y-1">
          {areasOfImprovement.map((area, i) => (
            <div key={i} className="flex items-center gap-2 text-xs font-bold text-slate-700 bg-slate-50 px-2 py-1 rounded-lg border border-slate-100">
               <Briefcase className="w-3 h-3 text-slate-400" />
               {area}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
