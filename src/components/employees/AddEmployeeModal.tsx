import { FormEvent } from 'react';
import { Loader2, Check } from 'lucide-react';
import Modal from '../ui/Modal';
import { cn } from '../../lib/utils';

interface AddEmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: FormEvent) => void;
  departments: string[];
  isAdding: boolean;
  added: boolean;
}

export default function AddEmployeeModal({
  isOpen,
  onClose,
  onSubmit,
  departments,
  isAdding,
  added
}: AddEmployeeModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Agregar Nuevo Empleado">
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nombre Completo</label>
            <input type="text" required className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500" placeholder="Ej: Juan Perez" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email Corporativo</label>
            <input type="email" required className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500" placeholder="juan@empresa.com" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Departamento</label>
            <select className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500">
              {departments.filter(d => d !== 'Todas').map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Rol / Puesto</label>
            <input type="text" required className="w-full p-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-emerald-500" placeholder="Ej: Desarrollador Sr." />
          </div>
        </div>
        <div className="pt-4 flex gap-3">
           <button 
             type="button"
             onClick={onClose}
             className="flex-1 py-2 border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-colors"
           >
             Cancelar
           </button>
           <button 
             type="submit"
             disabled={isAdding}
             className={cn(
               "flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-widest text-white transition-all flex items-center justify-center gap-2",
               added ? "bg-emerald-500" : "bg-slate-900 hover:bg-slate-800"
             )}
           >
             {isAdding ? <Loader2 className="w-4 h-4 animate-spin" /> : added ? <Check className="w-4 h-4" /> : 'Crear Empleado'}
             {isAdding ? 'Procesando...' : added ? '¡Creado!' : 'Crear Empleado'}
           </button>
        </div>
      </form>
    </Modal>
  );
}
