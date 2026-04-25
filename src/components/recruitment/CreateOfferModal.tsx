import { FormEvent } from 'react';
import { AlertTriangle, Check } from 'lucide-react';
import Modal from '../ui/Modal';
import { Candidate } from '../../types';

interface CreateOfferModalProps {
  offerCandidate: Candidate | null;
  offerSalary: string;
  setOfferSalary: (val: string) => void;
  onClose: () => void;
  onSubmit: (e: FormEvent) => void;
  budgetByRole: Record<string, number>;
}

export default function CreateOfferModal({
  offerCandidate,
  offerSalary,
  setOfferSalary,
  onClose,
  onSubmit,
  budgetByRole
}: CreateOfferModalProps) {
  return (
    <Modal 
      isOpen={!!offerCandidate} 
      onClose={onClose} 
      title="Crear Propuesta de Oferta"
    >
      <form onSubmit={onSubmit} className="space-y-6">
         <div className="space-y-4">
            <div className="space-y-1">
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Salario Base Mensual ($)</label>
               <input 
                 type="number" 
                 required
                 value={offerSalary}
                 onChange={(e) => setOfferSalary(e.target.value)}
                 className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                 placeholder="Ej: 5500"
               />
               {offerCandidate && (
                 <p className="text-[10px] text-slate-500 italic mt-1">
                   Presupuesto para {offerCandidate.role}: <span className="font-bold text-slate-800">${budgetByRole[offerCandidate.role]?.toLocaleString() || '5,000'}</span>
                 </p>
               )}
            </div>
            <div className="space-y-1">
               <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Beneficios Incluidos</label>
               <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                     <Check className="w-3 h-3 text-emerald-500" /> Prestación médica superior
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                     <Check className="w-3 h-3 text-emerald-500" /> Presupuesto para formación ($1,000 anual)
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                     <Check className="w-3 h-3 text-emerald-500" /> Home office flexible
                  </div>
               </div>
            </div>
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
              className="flex-1 py-3 bg-emerald-600 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-emerald-700"
            >
              Enviar Oferta
            </button>
         </div>
      </form>
    </Modal>
  );
}
