import { FormEvent } from 'react';
import { Calendar, ClipboardList, Loader2, Check } from 'lucide-react';
import { cn } from '../../lib/utils';
import Modal from '../ui/Modal';

interface ClimateSurveyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: FormEvent) => void;
  isCreating: boolean;
  created: boolean;
}

export default function ClimateSurveyModal({
  isOpen,
  onClose,
  onSubmit,
  isCreating,
  created
}: ClimateSurveyModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Lanzar Nueva Encuesta">
      <form onSubmit={onSubmit} className="space-y-6">
        <div className="space-y-4">
           <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Título de la Encuesta</label>
              <input type="text" required placeholder="Ej: Clima Q2 2024" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-1 focus:ring-emerald-500 focus:outline-none" />
           </div>
           <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1 text-left">
                 <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                   <Calendar className="w-3 h-3" />
                   Fecha Cierre
                 </label>
                 <input type="date" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-1 focus:ring-emerald-500 focus:outline-none" />
              </div>
              <div className="space-y-1 text-left">
                 <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                   <ClipboardList className="w-3 h-3" />
                   Plantilla
                 </label>
                 <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-1 focus:ring-emerald-500 focus:outline-none">
                    <option>Estándar Gallup Q12</option>
                    <option>eNPS Trimestral</option>
                    <option>Bienestar y Salud Mental</option>
                 </select>
              </div>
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
             {isCreating ? <Loader2 className="w-4 h-4 animate-spin" /> : created ? <Check className="w-4 h-4" /> : 'Lanzar Encuesta'}
             {isCreating ? 'Procesando...' : created ? '¡Lanzada!' : 'Lanzar Encuesta'}
           </button>
        </div>
      </form>
    </Modal>
  );
}
