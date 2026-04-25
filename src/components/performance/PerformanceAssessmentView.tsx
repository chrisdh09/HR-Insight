import { useState } from 'react';
import { ArrowLeft, BrainCircuit, Star, History, TrendingUp, Target } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Employee } from '../../types';

interface PerformanceAssessmentViewProps {
  selectedEmployee: Employee;
  onBack: () => void;
}

export default function PerformanceAssessmentView({ 
  selectedEmployee, 
  onBack 
}: PerformanceAssessmentViewProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [isFinalized, setIsFinalized] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("Borrador guardado correctamente.");
    }, 1000);
  };

  const handleFinalize = () => {
    if (confirm("¿Estás seguro de finalizar esta evaluación? Una vez finalizada no se podrá modificar.")) {
      setIsFinalized(true);
      setTimeout(() => {
        alert("Evaluación finalizada con éxito.");
        onBack();
      }, 500);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors font-semibold text-sm group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Volver al listado
      </button>

      <div className="flex flex-col lg:flex-row gap-8">
         {/* Left Column: Assessment Form */}
         <div className="flex-1 space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-8">
              <div className="flex items-center gap-4 pb-6 border-b border-slate-100">
                 <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center text-xl font-bold text-emerald-600 border border-emerald-100">
                    {selectedEmployee.name.charAt(0)}
                 </div>
                 <div>
                    <h2 className="text-xl font-bold text-slate-800 tracking-tight">Evaluación: {selectedEmployee.name}</h2>
                    <p className="text-slate-500 text-sm italic">Ciclo Anual 2024 • Fase de Calibración</p>
                 </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex items-start gap-4">
                 <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
                    <BrainCircuit className="w-5 h-5 text-emerald-600" />
                 </div>
                 <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">IA Assistant (Evaluador Sugerido)</p>
                    <p className="text-xs text-slate-600 leading-relaxed italic">
                      "Basado en los entregables de {selectedEmployee.name} este trimestre, se sugiere un score base de <span className="font-bold text-emerald-600">8.8</span>. Ha superado las metas de velocidad pero tiene margen de mejora en documentación técnica."
                    </p>
                 </div>
              </div>

              {/* Dimensions */}
              {[
                { title: 'Competencias Técnicas', desc: 'Dominio de herramientas, lenguajes y metodologías aplicadas al rol.' },
                { title: 'Habilidades Blandas', desc: 'Comunicación, trabajo en equipo y resolución de conflictos.' },
                { title: 'Cumplimiento de Objetivos', desc: 'Nivel de alcance de los KPIs definidos al inicio del ciclo.' }
              ].map((dim, idx) => (
                <div key={idx} className="space-y-4">
                   <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                         <h4 className="font-bold text-slate-800 text-sm tracking-tight">{dim.title}</h4>
                         <p className="text-xs text-slate-400 mt-1">{dim.desc}</p>
                      </div>
                      <div className="flex items-center gap-1">
                         {[1, 2, 3, 4, 5].map(star => (
                           <Star key={star} className={cn("w-4 h-4", star <= 4 ? "text-amber-400 fill-amber-400" : "text-slate-200")} />
                         ))}
                      </div>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                         <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-2">Autoevaluación</p>
                         <p className="text-xs text-slate-600 leading-relaxed italic">"Considero que he superado los objetivos técnicos de este trimestre..."</p>
                      </div>
                      <div className="p-4 bg-emerald-50/30 rounded-xl border border-emerald-100">
                         <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest mb-2">Comentario Líder</p>
                         <textarea 
                           className="w-full bg-transparent border-none focus:outline-none text-xs text-slate-700 resize-none h-12 italic"
                           placeholder="Escribe el feedback aquí..."
                         ></textarea>
                      </div>
                   </div>
                </div>
              ))}

              <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-xl space-y-6">
                <div>
                  <h4 className="text-indigo-400 font-bold text-sm uppercase tracking-widest">Plan de Acción Estratégico</h4>
                  <p className="text-slate-400 text-[10px] mt-1 font-bold uppercase tracking-widest">Generado automáticamente por IA basado en brechas</p>
                </div>
                
                <div className="space-y-4">
                  <div 
                    onClick={() => alert("Asignando taller de comunicación asertiva...")}
                    className="flex items-start gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 hover:border-indigo-500/50 transition-colors cursor-pointer group"
                  >
                    <div className="p-2 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                      <TrendingUp className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-white text-xs font-bold mb-1 group-hover:text-indigo-400 transition-colors">Taller: Comunicación Asertiva en Liderazgo</p>
                      <p className="text-[10px] text-slate-400">Objetivo: Reducir fricción en la delegación de tareas técnicas.</p>
                    </div>
                  </div>
                  
                  <div 
                    onClick={() => alert("Agendando sesión 1:1 estratégica...")}
                    className="flex items-start gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 hover:border-emerald-500/50 transition-colors cursor-pointer group"
                  >
                    <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                      <Target className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-white text-xs font-bold mb-1 group-hover:text-emerald-400 transition-colors">Sesión 1:1 con Head of Engineering</p>
                      <p className="text-[10px] text-slate-400">Objetivo: Alinear expectativas de carrera y retos de escalabilidad.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-end gap-3">
                 <button 
                   onClick={handleSave}
                   disabled={isSaving}
                   className="px-6 py-2 border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-colors disabled:opacity-50"
                 >
                   {isSaving ? 'Guardando...' : 'Guardar Borrador'}
                 </button>
                 <button 
                   onClick={handleFinalize}
                   className="px-6 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-emerald-700 transition-colors shadow-md shadow-emerald-200"
                 >
                   Finalizar Evaluación
                 </button>
              </div>
            </div>
         </div>

         {/* Right Column: Score Summary */}
         <div className="w-full lg:w-80 space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-8 leading-none">Score Final Proyectado</p>
               <div className="relative inline-flex items-center justify-center mb-8">
                  <svg className="w-36 h-36 transform -rotate-180">
                    <circle cx="72" cy="72" r="64" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-100" />
                    <circle cx="72" cy="72" r="64" stroke="currentColor" strokeWidth="10" fill="transparent" strokeDasharray="402" strokeDashoffset="40.2" className="text-emerald-500" strokeLinecap="round" />
                  </svg>
                  <span className="absolute text-4xl font-bold text-slate-800 tracking-tighter">9.0</span>
               </div>
               <div className="space-y-4 text-left">
                  <div className="flex justify-between items-center text-xs">
                     <span className="text-slate-500">Auto-score</span>
                     <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded">9.2</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                     <span className="text-slate-500">Líder-score (Sugerido)</span>
                     <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">8.8</span>
                  </div>
               </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2 leading-none">
                  <History className="w-4 h-4" />
                  Historial de Evaluación
                </h5>
                <div className="space-y-3">
                   {[
                     { year: '2023', score: '92%', status: 'Completado' },
                     { year: '2022', score: '88%', status: 'Completado' }
                   ].map((item, i) => (
                     <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer border border-transparent hover:border-slate-100 group">
                        <span className="text-xs font-bold text-slate-700 group-hover:text-emerald-600 transition-colors uppercase tracking-widest font-mono">Q4 {item.year}</span>
                        <span className="text-xs font-bold text-slate-400">{item.score}</span>
                     </div>
                   ))}
                </div>
            </div>
         </div>
      </div>
    </div>
  );
}
