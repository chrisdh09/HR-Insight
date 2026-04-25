import { BrainCircuit, Loader2 } from 'lucide-react';
import { cn } from '../../lib/utils';

interface DashboardHeaderProps {
  loading: boolean;
  aiInsight: any;
}

export default function DashboardHeader({ loading, aiInsight }: DashboardHeaderProps) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Panel de Control Estratégico</h1>
        <p className="text-slate-500 text-sm">Estado actual de la cultura y el talento.</p>
      </div>
      
      <div className="flex-1 lg:max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-start gap-5 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl -mr-16 -mt-16"></div>
        <div className="bg-slate-800 p-2.5 rounded-xl shrink-0 border border-slate-700">
          <BrainCircuit className="w-5 h-5 text-emerald-400" />
        </div>
        <div className="relative z-10 flex-1">
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Resumen Ejecutivo IA</p>
            {loading && <Loader2 className="w-3 h-3 animate-spin text-emerald-400" />}
          </div>
          <p className="text-sm text-slate-300 leading-relaxed italic">
            {loading 
              ? "Sincronizando con red neuronal..." 
              : `"${aiInsight?.summary || "La organización muestra estabilidad, pero se recomienda monitorear el clima en áreas técnicas."}"`
            }
          </p>
        </div>
      </div>
    </div>
  );
}
