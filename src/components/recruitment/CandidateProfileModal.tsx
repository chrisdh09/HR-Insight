import { Zap, ShieldCheck, History, HandCoins, AlertTriangle, X, Check, ArrowRight, FileText, FileDown, Loader2, Briefcase, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Candidate, CandidateStage } from '../../types';
import { cn } from '../../lib/utils';
import { FormEvent } from 'react';

interface CandidateProfileModalProps {
  selectedCandidate: Candidate | null;
  onClose: () => void;
  showCV: boolean;
  setShowCV: (val: boolean) => void;
  isGeneratingSummary: boolean;
  onGenerateSummary: (c: Candidate) => void;
  isEditingRole: boolean;
  setIsEditingRole: (val: boolean) => void;
  newRole: string;
  setNewRole: (val: string) => void;
  onRoleUpdate: (e: FormEvent) => void;
  onDiscard: (c: Candidate) => void;
  onAdvance: (c: Candidate) => void;
}

export default function CandidateProfileModal({
  selectedCandidate,
  onClose,
  showCV,
  setShowCV,
  isGeneratingSummary,
  onGenerateSummary,
  isEditingRole,
  setIsEditingRole,
  newRole,
  setNewRole,
  onRoleUpdate,
  onDiscard,
  onAdvance
}: CandidateProfileModalProps) {
  return (
    <AnimatePresence>
      {selectedCandidate && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-end">
           <motion.div 
             initial={{ x: '100%' }}
             animate={{ x: 0 }}
             exit={{ x: '100%' }}
             transition={{ type: 'spring', damping: 25, stiffness: 200 }}
             className="bg-white w-full max-w-xl h-full shadow-2xl overflow-y-auto"
           >
              <div className="p-8 space-y-8">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                       <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center text-xl font-bold text-emerald-600 border border-emerald-100 relative">
                         {selectedCandidate.name.charAt(0)}
                         {selectedCandidate.aiAssessment?.recommendation === 'Apto' && (
                           <div className="absolute -top-1 -right-1 bg-emerald-500 text-white rounded-full p-1 shadow-sm" title="Recomendación IA: Apto">
                              <ShieldCheck className="w-4 h-4" />
                           </div>
                         )}
                       </div>
                       <div>
                          <div className="flex items-center gap-2">
                             <h2 className="text-xl font-bold text-slate-800">{selectedCandidate.name}</h2>
                             {selectedCandidate.stage === 'descartado' && (
                               <span className="bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border border-rose-100 flex items-center gap-1">
                                  <X className="w-3 h-3" />
                                  Descartado
                               </span>
                             )}
                          </div>
                          {isEditingRole ? (
                             <form onSubmit={onRoleUpdate} className="flex items-center gap-2 mt-1">
                               <input 
                                 autoFocus
                                 value={newRole}
                                 onChange={(e) => setNewRole(e.target.value)}
                                 placeholder="Nuevo rol..."
                                 className="text-xs p-1 px-2 border border-slate-200 rounded-lg focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                               />
                               <button type="submit" className="p-1 text-emerald-600 hover:bg-emerald-50 rounded">
                                 <Check className="w-3 h-3" />
                               </button>
                               <button type="button" onClick={() => setIsEditingRole(false)} className="p-1 text-slate-400 hover:bg-slate-50 rounded">
                                 <X className="w-3 h-3" />
                               </button>
                             </form>
                           ) : (
                             <div className="flex items-center gap-2 group/role">
                               <p className="text-sm text-slate-500 font-medium italic">{selectedCandidate.role}</p>
                               <button 
                                 onClick={() => {
                                   setNewRole(selectedCandidate.role || '');
                                   setIsEditingRole(true);
                                 }}
                                 className="opacity-0 group-hover/role:opacity-100 p-1 text-slate-400 hover:text-emerald-600 transition-all"
                               >
                                 <Briefcase className="w-3 h-3" />
                               </button>
                             </div>
                           )}
                       </div>
                    </div>
                    <div className="flex items-center gap-2">
                       <button 
                         onClick={() => setShowCV(!showCV)}
                         className={cn(
                           "p-2 rounded-lg transition-all",
                           showCV ? "bg-emerald-100 text-emerald-600" : "hover:bg-slate-50 text-slate-400 hover:text-emerald-600"
                         )}
                         title={showCV ? "Ver Perfil" : "Ver CV PDF"}
                       >
                         <FileText className="w-5 h-5" />
                       </button>
                       <button 
                         onClick={() => onGenerateSummary(selectedCandidate)}
                         disabled={isGeneratingSummary}
                         className="p-2 hover:bg-slate-50 rounded-lg transition-colors text-slate-400 hover:text-emerald-600 group"
                         title="Generar Resumen de Proceso"
                       >
                         {isGeneratingSummary ? <Loader2 className="w-5 h-5 animate-spin" /> : <FileDown className="w-5 h-5" />}
                       </button>
                       <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full transition-colors">
                         <X className="w-6 h-6 text-slate-400" />
                       </button>
                    </div>
                 </div>

                 {showCV ? (
                   <div className="flex-1 min-h-[600px] bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-300">
                      {selectedCandidate.cvUrl ? (
                        <iframe 
                          src={selectedCandidate.cvUrl} 
                          className="w-full h-full border-none"
                          title={`CV de ${selectedCandidate.name}`}
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4 p-10 text-center">
                           <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center">
                              <AlertTriangle className="w-8 h-8" />
                           </div>
                           <div>
                              <p className="font-bold">CV no disponible</p>
                              <p className="text-xs">El candidato no ha adjuntado un archivo PDF aún.</p>
                           </div>
                        </div>
                      )}
                   </div>
                 ) : (
                   <>
                     <div className="grid grid-cols-3 gap-6">
                       <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center relative overflow-hidden group">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 relative z-10">Score IA</p>
                          <h4 className="text-lg font-bold text-emerald-600 relative z-10">{selectedCandidate.score}/100</h4>
                          <span className="absolute -bottom-1 -right-1 w-12 h-12 text-emerald-500/5 group-hover:scale-110 transition-transform" />
                       </div>
                       <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Encargado</p>
                          <h4 className="text-xs font-bold text-slate-700 flex items-center justify-center gap-1">
                             <Users className="w-3 h-3 text-slate-400" />
                             {selectedCandidate.assignedUser || 'Sin asignar'}
                           </h4>
                       </div>
                       <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Etapa Actual</p>
                          <h4 className={cn(
                            "text-[10px] font-bold inline-block px-2 py-0.5 rounded uppercase",
                            selectedCandidate.stage === 'descartado' ? "bg-rose-50 text-rose-600" : "bg-indigo-50 text-indigo-600"
                          )}>
                            {selectedCandidate.stage}
                          </h4>
                        </div>
                     </div>

                     {/* AI Assessment Section */}
                    <div className="bg-emerald-50/30 border border-emerald-100 rounded-2xl p-5 space-y-4">
                       <div className="flex items-center justify-between">
                          <h4 className="font-bold text-emerald-800 text-xs uppercase tracking-widest flex items-center gap-2">
                            <Zap className="w-4 h-4 fill-emerald-500 text-emerald-500" />
                            Análisis de CV por IA
                          </h4>
                          <span className={cn(
                            "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest border",
                            selectedCandidate.aiAssessment?.recommendation === 'Apto' ? "bg-emerald-500 text-white border-emerald-500" : "bg-amber-100 text-amber-700 border-amber-200"
                          )}>
                            {selectedCandidate.aiAssessment?.recommendation || 'Evaluando...'}
                          </span>
                       </div>
                       <p className="text-sm text-slate-600 italic leading-relaxed">
                         {selectedCandidate.aiAssessment?.justification || "El sistema está analizando las habilidades técnicas y la experiencia previa..."}
                       </p>
                    </div>
                    
                    {/* History Timeline */}
                    <div className="space-y-4">
                       <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2 uppercase tracking-wide">
                         <History className="w-4 h-4 text-slate-400" />
                         Historial & Trazabilidad
                       </h4>
                       <div className="space-y-6 relative ml-3">
                          <div className="absolute left-0 top-2 bottom-2 w-0.5 bg-slate-100"></div>
                          {(selectedCandidate.history || []).map((log, i) => (
                            <div key={i} className="relative pl-6">
                               <div className={cn(
                                 "absolute left-[-4px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-white",
                                 i === 0 ? "bg-slate-400" : "bg-emerald-500 shadow-sm"
                               )}></div>
                               <div className="flex items-center justify-between mb-1">
                                  <span className="text-[10px] font-bold text-slate-800 uppercase tracking-widest">
                                    {log.from === 'inicio' ? 'Ingreso al Pipeline' : `Movido a ${log.to}`}
                                  </span>
                                  <span className="text-[9px] text-slate-400 font-mono italic">{log.date}</span>
                               </div>
                               <p className="text-[10px] text-slate-500 italic">Por: <span className="font-bold">{log.user}</span></p>
                               {log.comment && (
                                 <div className="mt-2 text-xs text-slate-600 p-2 bg-slate-50 rounded-lg border border-slate-100">
                                    {log.comment}
                                 </div>
                               )}
                            </div>
                          ))}
                       </div>
                    </div>

                    {/* Offer Section */}
                    {selectedCandidate.stage === 'oferta' && (
                      <div className="space-y-4 bg-amber-50/30 border border-amber-100 rounded-2xl p-5">
                         <div className="flex items-center justify-between">
                            <h4 className="font-bold text-amber-800 text-xs uppercase tracking-widest flex items-center gap-2">
                              <HandCoins className="w-4 h-4 text-amber-500" />
                              Detalles de la Oferta
                            </h4>
                            {selectedCandidate.offer?.exceedsBudget && (
                              <span className="flex items-center gap-1 text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded border border-rose-100 uppercase animate-pulse">
                                 <AlertTriangle className="w-3 h-3" />
                                 Excede Presupuesto
                              </span>
                            )}
                         </div>
                         {selectedCandidate.offer ? (
                           <div className="grid grid-cols-2 gap-4">
                              <div>
                                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Salario Ofrecido</p>
                                 <p className="text-xl font-bold text-slate-800">${selectedCandidate.offer.salary.toLocaleString()}</p>
                              </div>
                              <div>
                                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Beneficios</p>
                                 <div className="flex flex-wrap gap-1">
                                    {selectedCandidate.offer.benefits.map((b, i) => (
                                      <span key={i} className="text-[9px] bg-white text-slate-600 px-1.5 py-0.5 rounded border border-slate-200">
                                        {b}
                                      </span>
                                    ))}
                                 </div>
                              </div>
                           </div>
                         ) : (
                           <p className="text-xs text-slate-500 italic">No hay una propuesta formal cargada aún.</p>
                         )}
                      </div>
                    )}
                   </>
                 )}

                 {/* Action Buttons */}
                 <div className="space-y-4 pt-4 border-t border-slate-100">
                    <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2 tracking-tight">
                       Acciones de Proceso
                    </h4>
                    {selectedCandidate.stage !== 'descartado' ? (
                      <div className="flex items-center gap-3">
                         <button 
                           onClick={() => onDiscard(selectedCandidate)}
                           className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-rose-50 hover:text-rose-600 transition-colors flex items-center justify-center gap-2"
                         >
                           <X className="w-4 h-4" />
                           Descartar
                         </button>
                         <button 
                           onClick={() => onAdvance(selectedCandidate)}
                           disabled={selectedCandidate.stage === 'oferta'}
                           className="flex-1 py-3 bg-emerald-600 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 disabled:opacity-50"
                         >
                           {selectedCandidate.stage === 'oferta' ? (
                             <>
                               <Check className="w-4 h-4" />
                               En Oferta Final
                             </>
                           ) : (
                             <>
                               <ArrowRight className="w-4 h-4" />
                               Avanzar Etapa
                             </>
                           )}
                         </button>
                      </div>
                    ) : (
                      <div className="p-4 bg-rose-50 rounded-xl border border-rose-100 inline-block w-full">
                         <p className="text-xs font-bold text-rose-600 uppercase tracking-widest mb-1">Motivo de Descarte</p>
                         <p className="text-sm text-slate-700 italic">"{selectedCandidate.rejectionReason || 'No especificado'}"</p>
                      </div>
                    )}
                 </div>
              </div>
           </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
