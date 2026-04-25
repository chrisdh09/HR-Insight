import { Award, Target, TrendingUp, AlertTriangle } from 'lucide-react';

export default function PerformanceKPICards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-36 flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="flex items-center gap-3 text-emerald-600 bg-emerald-50 w-fit px-2 py-0.5 rounded">
           <Award className="w-3.5 h-3.5" />
           <span className="text-[9px] font-bold uppercase tracking-widest">Top Performer</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800 tracking-tight leading-none mb-1">Ana Garcia</h3>
          <p className="text-xs text-slate-400 font-medium">Head of Sales • +12% vs Meta</p>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-36 flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="flex items-center gap-3 text-slate-800 bg-slate-50 w-fit px-2 py-0.5 rounded">
           <Target className="w-3.5 h-3.5 text-indigo-500" />
           <span className="text-[9px] font-bold uppercase tracking-widest">Estado Ciclo</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800 tracking-tight leading-none mb-1">75% Concluido</h3>
          <p className="text-xs text-slate-400 font-medium italic">Evaluación Q2 2024</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-36 flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="flex items-center gap-3 text-emerald-600 bg-emerald-50 w-fit px-2 py-0.5 rounded">
           <TrendingUp className="w-3.5 h-3.5" />
           <span className="text-[9px] font-bold uppercase tracking-widest">Tendencia</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800 tracking-tight leading-none mb-1">+4.2%</h3>
          <p className="text-xs text-slate-400 font-medium italic">Análisis inter-trimestral</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-36 flex flex-col justify-between group hover:shadow-md transition-shadow">
        <div className="flex items-center gap-3 text-rose-600 bg-rose-50 w-fit px-2 py-0.5 rounded">
           <AlertTriangle className="w-3.5 h-3.5" />
           <span className="text-[9px] font-bold uppercase tracking-widest">Pendientes</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800 tracking-tight leading-none mb-1">32 Solicitudes</h3>
          <p className="text-xs text-slate-400 font-medium italic">Esperando feedback de líder</p>
        </div>
      </div>
    </div>
  );
}
