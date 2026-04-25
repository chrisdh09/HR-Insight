import { FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import Modal from '../ui/Modal';
import { Candidate, CandidateStage } from '../../types';

interface AdvanceStageModalProps {
  advanceCandidate: Candidate | null;
  nextStage: CandidateStage | null;
  advanceComment: string;
  setAdvanceComment: (val: string) => void;
  nextAssignedUser: string;
  setNextAssignedUser: (val: string) => void;
  onClose: () => void;
  onSubmit: (e: FormEvent) => void;
  recruiters: string[];
}

export default function AdvanceStageModal({
  advanceCandidate,
  nextStage,
  advanceComment,
  setAdvanceComment,
  nextAssignedUser,
  setNextAssignedUser,
  onClose,
  onSubmit,
  recruiters
}: AdvanceStageModalProps) {
  return (
    <Modal 
      isOpen={!!advanceCandidate} 
      onClose={onClose} 
      title={`Avanzar a ${nextStage}`}
    >
      <form onSubmit={onSubmit} className="space-y-6">
        <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 flex items-center gap-4">
           <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-emerald-600">
              <ArrowRight className="w-5 h-5" />
           </div>
           <div>
              <p className="text-xs font-bold text-slate-800 tracking-tight">Moviendo de {advanceCandidate?.stage} a {nextStage}</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Candidato: {advanceCandidate?.name}</p>
           </div>
        </div>

        <div className="space-y-4">
           <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Encargado de la etapa ({nextStage})</label>
              <select 
                required
                value={nextAssignedUser}
                onChange={(e) => setNextAssignedUser(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-1 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="">Seleccionar responsable...</option>
                {recruiters.map(user => (
                  <option key={user} value={user}>{user}</option>
                ))}
              </select>
           </div>

           <div className="space-y-1">
              <div className="flex items-center justify-between">
                 <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Comentarios obligatorios</label>
                 <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded uppercase">Requerido</span>
              </div>
              <textarea 
                required
                value={advanceComment}
                onChange={(e) => setAdvanceComment(e.target.value)}
                placeholder="Detalla cómo fue el proceso en esta etapa, feedback técnico, etc."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-1 focus:ring-emerald-500 focus:outline-none h-32 italic"
              />
           </div>
        </div>

        <div className="flex gap-3 pt-2">
           <button 
             type="button"
             onClick={onClose}
             className="flex-1 py-3 border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-colors"
           >
             Cancelar
           </button>
           <button 
             type="submit"
             className="flex-1 py-3 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-slate-800 shadow-lg shadow-slate-200 transition-all flex items-center justify-center gap-2"
           >
             Confirmar Avance
             <Check className="w-4 h-4" />
           </button>
        </div>
      </form>
    </Modal>
  );
}
