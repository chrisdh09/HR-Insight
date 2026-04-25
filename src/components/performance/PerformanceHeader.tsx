import { cn } from '../../lib/utils';

interface PerformanceHeaderProps {
  cycleType: 'active' | 'historical';
  onCycleTypeChange: (type: 'active' | 'historical') => void;
}

export default function PerformanceHeader({ cycleType, onCycleTypeChange }: PerformanceHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Gestión del Desempeño</h1>
        <p className="text-slate-500 text-sm">Analiza el rendimiento individual y colectivo bajo estándares objetivos.</p>
      </div>
      <div className="flex items-center gap-2 p-1.5 bg-slate-100 rounded-xl border border-slate-200">
         <button 
           onClick={() => onCycleTypeChange('active')}
           className={cn(
             "px-4 py-1.5 text-xs font-bold rounded-lg uppercase tracking-widest transition-all",
             cycleType === 'active' ? "bg-white text-slate-800 shadow-sm border border-slate-200" : "text-slate-400 hover:text-slate-600 hover:bg-slate-200"
           )}
         >
           Ciclo Activo
         </button>
         <button 
           onClick={() => onCycleTypeChange('historical')}
           className={cn(
             "px-4 py-1.5 text-xs font-bold rounded-lg uppercase tracking-widest transition-all",
             cycleType === 'historical' ? "bg-white text-slate-800 shadow-sm border border-slate-200" : "text-slate-400 hover:text-slate-600 hover:bg-slate-200"
           )}
         >
           Histórico
         </button>
      </div>
    </div>
  );
}
