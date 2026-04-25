import { AlertTriangle } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Employee } from '../../types';

interface DashboardRiskAlertsProps {
  loading: boolean;
  aiInsight: any;
  employees: Employee[];
}

export default function DashboardRiskAlerts({ loading, aiInsight, employees }: DashboardRiskAlertsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-500" />
            <h4 className="font-bold text-slate-800 text-sm">Alertas Críticas (People Analytics)</h4>
          </div>
          {aiInsight?.riskLevel && (
             <div className={cn(
               "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest border",
               aiInsight.riskLevel === 'Alto' ? "bg-rose-50 text-rose-600 border-rose-100" : "bg-amber-50 text-amber-600 border-amber-100"
             )}>
               Riesgo {aiInsight.riskLevel}
             </div>
          )}
        </div>
        <div className="space-y-4">
          {loading ? (
            [1, 2].map(i => (
              <div key={i} className="h-12 bg-slate-50 animate-pulse rounded-xl"></div>
            ))
          ) : (
            <>
              <div className="flex items-start gap-4 p-4 bg-rose-50/50 border border-rose-100 rounded-xl group hover:bg-rose-50 transition-colors">
                <div className="w-2 h-2 rounded-full bg-rose-500 mt-1.5 shrink-0 animate-pulse"></div>
                <p className="text-sm font-semibold text-rose-900 leading-snug">
                  {aiInsight?.mainProblem || "Detectado riesgo de desconexión en el equipo de Ingeniería Infraestructura."}
                </p>
              </div>
              {aiInsight?.recommendations?.slice(0, 1).map((rec: any, idx: number) => (
                <div key={idx} className="flex items-start gap-4 p-4 bg-amber-50/50 border border-amber-100 rounded-xl group hover:bg-amber-50 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0"></div>
                  <p className="text-sm font-semibold text-amber-900 leading-snug">
                    Recomendación IA: {rec.action}
                  </p>
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <h4 className="font-bold text-slate-800 text-sm">Talento en Riesgo (Score Bajo)</h4>
          <button className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest hover:underline">
            Plan de Retención
          </button>
        </div>
        <div className="space-y-5">
          {employees.filter(e => e.performance < 85).slice(0, 3).map((employee) => (
            <div key={employee.id} className="flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-sm font-bold text-slate-400 group-hover:bg-rose-50 group-hover:text-rose-400 transition-colors">
                  {employee.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800 group-hover:text-rose-700 transition-colors">{employee.name}</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest">{employee.department} • {employee.role}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-rose-600 px-2 py-0.5 bg-rose-50 rounded italic">{employee.performance}% Desempeño</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
