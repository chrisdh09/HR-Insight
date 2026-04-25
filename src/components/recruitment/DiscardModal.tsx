import { FormEvent } from 'react';
import Modal from '../ui/Modal';
import { Candidate } from '../../types';

interface DiscardModalProps {
  rejectionCandidate: Candidate | null;
  rejectionReason: string;
  setRejectionReason: (val: string) => void;
  onClose: () => void;
  onSubmit: (e: FormEvent) => void;
}

export default function DiscardModal({
  rejectionCandidate,
  rejectionReason,
  setRejectionReason,
  onClose,
  onSubmit
}: DiscardModalProps) {
  return (
    <Modal 
      isOpen={!!rejectionCandidate} 
      onClose={onClose} 
      title="Motivo de Descarte (Obligatorio)"
    >
      <form onSubmit={onSubmit} className="space-y-6">
         <div className="space-y-4">
            <p className="text-sm text-slate-500 italic">
              Indica el motivo por el cual el candidato no continuará en el proceso. Esta información se guardará en su historial.
            </p>
            <textarea
              required
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-1 focus:ring-rose-500 focus:outline-none h-32 italic"
              placeholder="Ej: No cumple con la pretensión salarial / Perfil técnico insuficiente..."
            ></textarea>
         </div>
         <div className="flex gap-3">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 py-3 border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-widest text-slate-400 hover:bg-slate-50"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              className="flex-1 py-3 bg-rose-600 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-rose-700"
            >
              Confirmar Descarte
            </button>
         </div>
      </form>
    </Modal>
  );
}
