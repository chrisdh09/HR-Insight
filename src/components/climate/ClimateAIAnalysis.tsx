import { BrainCircuit, Loader2, ArrowUpRight, AlertCircle, MessageSquare } from 'lucide-react';

interface ClimateAIAnalysisProps {
  loading: boolean;
  aiData: any;
}

export default function ClimateAIAnalysis({ loading, aiData }: ClimateAIAnalysisProps) {
  return (
    <div className="bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-2xl overflow-hidden relative group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[100px] -mr-32 -mt-32"></div>
      <div className="p-8 border-b border-white/5 flex items-center justify-between relative z-10">
         <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
               <BrainCircuit className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h4 className="font-bold text-lg tracking-tight">Análisis Cognitivo Autónomo</h4>
              <p className="text-[10px] text-emerald-400/60 font-bold uppercase tracking-wider">Motor de IA: Groq • Tiempo Real</p>
            </div>
         </div>
         {loading && <Loader2 className="w-5 h-5 animate-spin text-emerald-400" />}
      </div>
      
      <div className="p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
          <div className="space-y-10">
             {loading ? (
               [1, 2].map(i => <div key={i} className="h-20 bg-white/5 animate-pulse rounded-2xl"></div>)
             ) : (
               <>
                 <div className="flex items-start gap-6 group/item">
                    <div className="p-2.5 bg-emerald-400/10 rounded-xl shrink-0 group-hover/item:bg-emerald-400/20 transition-colors">
                      <ArrowUpRight className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div className="space-y-2">
                      <h5 className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Patrón Detectado</h5>
                      <p className="text-base text-slate-300 leading-relaxed italic">
                         {aiData?.insights?.[0]?.description || "La organización muestra una resiliencia cultural superior al promedio del sector."}
                      </p>
                    </div>
                 </div>

                 <div className="p-6 bg-white/5 rounded-2xl border border-indigo-500/30 border-dashed">
                    <div className="flex items-center gap-2 mb-2">
                       <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></div>
                       <h5 className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Oportunidad de Refuerzo Positivo</h5>
                    </div>
                    <p className="text-xs text-slate-300 italic">
                       "El equipo de <span className="font-bold text-white">Diseño</span> ha mantenido una fricción operativa mínima por 3 meses. Sugerimos otorgar el 'Bono de Agilidad' o un día extra de descanso."
                    </p>
                 </div>

                 <div className="flex items-start gap-6 group/item">
                    <div className="p-2.5 bg-rose-400/10 rounded-xl shrink-0 group-hover/item:bg-rose-400/20 transition-colors">
                      <AlertCircle className="w-5 h-5 text-rose-400" />
                    </div>
                    <div className="space-y-2">
                      <h5 className="text-[10px] font-bold uppercase tracking-widest text-rose-400">Punto de Fricción Crítico</h5>
                      <p className="text-base text-white leading-relaxed font-medium">
                         {aiData?.mainProblem || "Cuello de botella detectado en la comunicación interdepartamental."}
                      </p>
                    </div>
                 </div>
               </>
             )}
          </div>
          
          <div className="bg-white/5 rounded-3xl p-8 border border-white/10 hover:border-emerald-500/30 transition-all group/card">
             <h5 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
               <MessageSquare className="w-4 h-4 text-emerald-400" />
               Estrategia Sugerida
             </h5>
             {loading ? (
               <div className="h-24 bg-white/5 animate-pulse rounded-2xl"></div>
             ) : (
               <>
                  <p className="text-lg text-slate-100 leading-relaxed font-bold">
                    {aiData?.recommendations?.[0]?.action}
                  </p>
                  <p className="text-sm text-slate-400 mt-4 leading-relaxed">
                    Esta acción tiene el potencial de mitigar el riesgo <span className="text-emerald-400 font-bold underline decoration-emerald-400/30 underline-offset-4">{aiData?.riskLevel}</span> detectado en las métricas de clima actuales.
                  </p>
                  <button className="mt-10 px-6 py-3 bg-white text-slate-900 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl group/btn overflow-hidden relative">
                     <span className="relative z-10 flex items-center gap-2">
                       Activar Plan de Acción
                       <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full group-hover/btn:scale-[10] transition-transform duration-500 absolute -right-4"></div>
                     </span>
                  </button>
               </>
             )}
          </div>
      </div>
    </div>
  );
}
