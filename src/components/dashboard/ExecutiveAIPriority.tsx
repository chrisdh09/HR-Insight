import { Sparkles, ArrowRight, ShieldAlert, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface ExecutiveAIPriorityProps {
  loading: boolean;
  aiInsight: any;
}

export default function ExecutiveAIPriority({ loading, aiInsight }: ExecutiveAIPriorityProps) {
  if (loading) return (
    <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-2xl animate-pulse h-48 flex items-center justify-center">
       <div className="text-emerald-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <Zap className="w-4 h-4 animate-bounce" />
          Sincronizando Diagnóstico Maestro...
       </div>
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-2xl relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] -mr-32 -mt-32 group-hover:bg-emerald-500/20 transition-colors duration-1000"></div>
      
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center gap-2 text-emerald-400">
             <ShieldAlert className="w-4 h-4" />
             <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Prioridad Crítica Detectada</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight leading-tight">
            {aiInsight?.mainProblem || "Carga operativa crítica en Ingeniería detectada"}
          </h2>
          <p className="text-slate-400 text-sm italic max-w-xl">
            {aiInsight?.summary?.split('.')[0]}. Se recomienda acción inmediata para prevenir deserción en roles clave.
          </p>
        </div>
        
        <div className="lg:col-span-4 flex justify-end">
           <button 
             onClick={() => alert("Ejecutando Plan de Mitigación de Fricción Operativa...")}
             className="flex items-center gap-3 bg-white hover:bg-emerald-50 text-slate-900 px-6 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all shadow-xl hover:translate-x-1"
           >
              Ejecutar Recomendación
              <ArrowRight className="w-4 h-4" />
           </button>
        </div>
      </div>

      <div className="mt-8 pt-8 border-t border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
         <div className="space-y-1">
            <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Nivel de Riesgo</p>
            <p className={cn(
              "text-xs font-bold",
              aiInsight?.riskLevel === 'Alto' ? "text-rose-400" : "text-emerald-400"
            )}>{aiInsight?.riskLevel || 'Medio'}</p>
         </div>
         <div className="space-y-1">
            <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Ahorro Estimado</p>
            <p className="text-xs font-bold text-white">$12,400 USD <span className="text-[9px] text-slate-500 font-normal tracking-normal">(Costo de Reemplazo)</span></p>
         </div>
         <div className="space-y-1">
            <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Próximo Hito</p>
            <p className="text-xs font-bold text-white">Revisión de Salarios Q2</p>
         </div>
         <div className="space-y-1 text-right">
            <button 
              onClick={() => alert("Abriendo análisis detallado de sentimientos y productividad...")}
              className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest hover:text-white transition-colors"
            >
               Ver Análisis Completo
            </button>
         </div>
      </div>
    </motion.div>
  );
}
