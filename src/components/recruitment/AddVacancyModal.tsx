import { FormEvent } from 'react';
import { Loader2, Check } from 'lucide-react';
import Modal from '../ui/Modal';
import { cn } from '../../lib/utils';

interface AddVacancyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: FormEvent) => void;
  isCreating: boolean;
  created: boolean;
}

export default function AddVacancyModal({
  isOpen,
  onClose,
  onSubmit,
  isCreating,
  created
}: AddVacancyModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Crear Nueva Vacante">
      <form onSubmit={onSubmit} className="space-y-6">
        <div className="space-y-4">
           <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Título de la Posición</label>
              <input type="text" required placeholder="Ej: Senior Fullstack Engineer" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-1 focus:ring-emerald-500 focus:outline-none" />
           </div>
           <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                 <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Departamento</label>
                 <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-1 focus:ring-emerald-500 focus:outline-none">
                    <option>Ingeniería</option>
                    <option>Producto</option>
                    <option>Diseño</option>
                    <option>RH</option>
                 </select>
              </div>
              <div className="space-y-1">
                 <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Presupuesto</label>
                 <input type="text" placeholder="Ej: $4,000 - $6,000" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-1 focus:ring-emerald-500 focus:outline-none" />
              </div>
           </div>
           <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Descripción Breve</label>
              <textarea className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-1 focus:ring-emerald-500 focus:outline-none h-24 italic" placeholder="Requisitos principales..."></textarea>
           </div>
        </div>
        <div className="pt-4 flex gap-3">
           <button 
             type="button"
             onClick={onClose}
             className="flex-1 py-3 border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-colors"
           >
             Cancelar
           </button>
           <button 
             type="submit"
             disabled={isCreating}
             className={cn(
               "flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-white transition-all flex items-center justify-center gap-2 shadow-lg",
               created ? "bg-emerald-500" : "bg-slate-900 hover:bg-slate-800 shadow-slate-200"
             )}
           >
             {isCreating ? <Loader2 className="w-4 h-4 animate-spin" /> : created ? <Check className="w-4 h-4" /> : 'Crear Vacante'}
             {isCreating ? 'Publicando...' : created ? '¡Publicada!' : 'Crear Vacante'}
           </button>
        </div>
      </form>
    </Modal>
  );
}
