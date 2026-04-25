import { useState, useEffect } from 'react';
import { getAIHRInsights } from '../../lib/groq';
import { 
  BrainCircuit, 
  Loader2, 
  Sparkles, 
  AlertCircle, 
  ArrowRight, 
  FileText, 
  CheckCircle2 
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface Insight {
  title: string;
  description: string;
}

interface Recommendation {
  action: string;
  priority: string;
}

interface AIResult {
  summary: string;
  mainProblem: string;
  riskLevel: 'Bajo' | 'Medio' | 'Alto';
  insights: Insight[];
  recommendations: Recommendation[];
}

export default function AIInsightsPage() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<AIResult | null>(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const result = await getAIHRInsights();
      setData(result);
      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center space-y-6">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-slate-100 border-t-emerald-600 rounded-full animate-spin"></div>
          <BrainCircuit className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-emerald-600" />
        </div>
        <div className="text-center space-y-2">
          <p className="text-slate-800 font-bold text-lg animate-pulse">Consultando Red Neuronal...</p>
          <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">Ejecutando People Analytics Avanzado</p>
        </div>
      </div>
    );
  }

  const riskColors = {
    'Bajo': 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    'Medio': 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    'Alto': 'text-rose-500 bg-rose-500/10 border-rose-500/20',
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
             <div className="p-2 bg-slate-900 rounded-lg">
                <BrainCircuit className="w-5 h-5 text-emerald-400" />
             </div>
             <div>
                <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Intelligence Hub</h1>
                <p className="text-slate-500 text-sm">Transformando datos crudos en decisiones estratégicas de negocio.</p>
             </div>
          </div>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          Recalcular Insights
        </button>
      </div>

      {/* Main Detection & Risk Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
         <div className="lg:col-span-3 bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[100px] -mr-32 -mt-32 group-hover:bg-emerald-500/10 transition-colors"></div>
            <div className="relative z-10 space-y-6">
               <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-[0.2em]">Detección Crítica Prioritaria</span>
               </div>
               <h2 className="text-3xl font-bold text-white leading-tight max-w-2xl">
                 "{data?.mainProblem}"
               </h2>
               <div className="flex items-center gap-6 pt-4">
                  <div className="space-y-1">
                     <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Nivel de Riesgo</p>
                     <div className={cn(
                       "px-3 py-1 rounded-full text-xs font-bold border w-fit",
                       riskColors[data?.riskLevel || 'Bajo']
                     )}>
                       {data?.riskLevel}
                     </div>
                  </div>
                  <div className="h-10 w-px bg-slate-800"></div>
                  <div className="space-y-1">
                     <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Impacto Estimado</p>
                     <p className="text-sm font-bold text-white italic">"Alta probabilidad de fuga de talento clave en Q2"</p>
                  </div>
               </div>
            </div>
         </div>

         <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
               <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Puntaje Salud Org.</h4>
               <div className="flex items-end gap-2">
                  <span className="text-5xl font-bold text-slate-800">7.8</span>
                  <span className="text-rose-500 font-bold text-sm mb-1">↓ 0.4</span>
               </div>
               <p className="text-xs text-slate-500 leading-relaxed">Tu organización está operando bajo el promedio del sector tecnológico (8.2).</p>
            </div>
            <button 
              onClick={() => alert("Abriendo comparativa de mercado (People Analytics Benchmark 2024)...")}
              className="w-full py-2 bg-slate-50 text-slate-600 rounded-lg text-[10px] font-bold uppercase tracking-widest border border-slate-200 hover:bg-slate-100 transition-colors mt-6"
            >
              Ver Benchmark
            </button>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Executive Summary */}
         <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
               <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-500" />
                  Análisis de Cruce de Datos
               </h4>
               <span className="text-[10px] font-bold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded uppercase tracking-widest">Multi-Cruce</span>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl border-l-4 border-indigo-500">
                <div className="flex items-center gap-2 mb-2">
                   <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Desempeño vs Fricción</p>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  El área de <span className="font-bold text-slate-800">Ingeniería</span> presenta alto rendimiento pero la fricción operativa ha subido un 15% por procesos de despliegue lentos. Riesgo de burnout detectado.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border-l-4 border-emerald-500">
                <div className="flex items-center gap-2 mb-2">
                   <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Reclutamiento vs Retención</p>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  Nuevos ingresos en <span className="font-bold text-slate-800">Ventas</span> están abandonando antes de los 6 meses. La fricción en el onboarding es el principal predictor del abandono temprano.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border-l-4 border-rose-500">
                <div className="flex items-center gap-2 mb-2">
                   <p className="text-[10px] font-bold text-rose-600 uppercase tracking-widest">Ausentismo vs Carga</p>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  Se detecta un patrón de incapacidades médicas recurrentes tras periodos de alta carga laboral en equipos con baja puntuación de "Equilibrio Vida-Trabajo".
                </p>
              </div>
            </div>

            <div className="prose prose-slate pt-4">
               <p className="text-slate-600 text-sm leading-relaxed italic border-l-4 border-slate-100 pl-4 py-2">
                  {data?.summary}
               </p>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4">
               {data?.insights.map((insight, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-2">
                     <p className="text-xs font-bold text-slate-800">{insight.title}</p>
                     <p className="text-[11px] text-slate-500 leading-tight">{insight.description}</p>
                  </div>
               ))}
            </div>
         </div>

         {/* Actionable Recommendations */}
         <div className="space-y-6">
            <h4 className="font-bold text-slate-800 text-sm px-2 flex items-center gap-2">
               <CheckCircle2 className="w-4 h-4 text-emerald-500" />
               Hoja de Ruta: Recomendaciones Accionables
            </h4>
            <div className="space-y-4">
               {data?.recommendations.map((rec, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="group bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all flex items-start gap-4"
                  >
                     <div className={cn(
                       "w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-sm",
                       rec.priority === 'High' ? "bg-rose-50 text-rose-600 border border-rose-100" : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                     )}>
                        {idx + 1}
                     </div>
                     <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                           <span className={cn(
                             "text-[9px] font-bold px-1.5 py-0.5 rounded uppercase",
                             rec.priority === 'High' ? "bg-rose-50 text-rose-500" : "bg-emerald-50 text-emerald-500"
                           )}>
                              Prioridad {rec.priority}
                           </span>
                           <span className="text-[10px] font-bold text-slate-300">Responsable: RH Líder</span>
                        </div>
                        <p className="text-sm font-bold text-slate-800 leading-snug group-hover:text-emerald-700 transition-colors">{rec.action}</p>
                     </div>
                     <button 
                       onClick={() => alert(`Iniciando plan de acción para: ${rec.action}`)}
                       className="p-2 hover:bg-slate-50 rounded-lg text-slate-300 group-hover:text-emerald-500 transition-colors"
                     >
                        <ArrowRight className="w-4 h-4" />
                     </button>
                  </motion.div>
               ))}
            </div>

            <div 
               onClick={() => alert("Asistente IA activado: Generando borradores de comunicación y cronogramas de implementación...")}
               className="p-6 bg-emerald-600 rounded-2xl text-white shadow-xl flex items-center justify-between group cursor-pointer overflow-hidden relative"
             >
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
               <div className="relative z-10">
                  <h5 className="font-bold text-sm">¿Necesitas una ejecución asistida?</h5>
                  <p className="text-[11px] text-emerald-100 mt-1">Nuestra IA puede generar los correos y planes detallados por ti.</p>
               </div>
               <div className="relative z-10 bg-white/20 p-2 rounded-lg group-hover:bg-white/30 transition-colors">
                  <Sparkles className="w-5 h-5" />
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
