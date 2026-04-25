import { BrainCircuit, Loader2 } from 'lucide-react';

interface PerformanceAIAnalysisProps {
  loading: boolean;
  aiData: any;
}

export default function PerformanceAIAnalysis({ loading, aiData }: PerformanceAIAnalysisProps) {
  return (
    <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 shadow-2xl relative overflow-hidden flex flex-col">
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[60px] -mr-16 -mt-16"></div>
      <div className="relative z-10 flex flex-col h-full">
         <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
               <BrainCircuit className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">Performance IA</h5>
              <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Análisis Automatizado</p>
            </div>
         </div>
         
         <div className="flex-1 space-y-6">
            {loading ? (
              <div className="flex items-center justify-center h-40">
                 <Loader2 className="w-6 h-6 animate-spin text-emerald-400" />
              </div>
            ) : (
              <>
                 <div className="space-y-2">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Problema Detectado</p>
                    <p className="text-sm text-slate-200 leading-relaxed font-medium">
                      {aiData?.mainProblem || "Estabilidad general positiva con ligeras desviaciones técnicas."}
                    </p>
                 </div>
                 <div className="space-y-2 bg-white/5 p-4 rounded-2xl border border-white/10">
                    <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Recomendación Clave</p>
                    <p className="text-xs text-slate-300 leading-relaxed italic">
                      {aiData?.recommendations?.[1]?.action || "Programar sesiones de coaching 1:1."}
                    </p>
                 </div>
              </>
            )}
         </div>
         
         <button className="w-full py-3 bg-emerald-600 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-emerald-500 transition-all shadow-lg active:scale-95 mt-8">
            Ver Reporte Avanzado
         </button>
      </div>
    </div>
  );
}
