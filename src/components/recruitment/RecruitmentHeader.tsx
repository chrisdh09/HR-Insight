import { Trello, LayoutGrid, Plus } from 'lucide-react';
import { cn } from '../../lib/utils';

interface RecruitmentHeaderProps {
  viewMode: 'kanban' | 'list';
  setViewMode: (mode: 'kanban' | 'list') => void;
  onNewVacancy: () => void;
}

export default function RecruitmentHeader({ viewMode, setViewMode, onNewVacancy }: RecruitmentHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Pipeline de Reclutamiento</h1>
        <p className="text-slate-500 text-sm">Gestiona el flujo de talento de forma visual y colaborativa.</p>
      </div>
      <div className="flex items-center gap-3">
         <div className="bg-slate-100 p-1 rounded-lg flex items-center border border-slate-200">
            <button 
              onClick={() => setViewMode('kanban')}
              className={cn("p-1.5 rounded-md transition-all flex items-center gap-2 px-3 text-xs font-bold uppercase tracking-widest", viewMode === 'kanban' ? "bg-white shadow-sm text-emerald-600" : "text-slate-400 hover:text-slate-600")}
            >
              <Trello className="w-3.5 h-3.5" />
              Kanban
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={cn("p-1.5 rounded-md transition-all flex items-center gap-2 px-3 text-xs font-bold uppercase tracking-widest", viewMode === 'list' ? "bg-white shadow-sm text-emerald-600" : "text-slate-400 hover:text-slate-600")}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Lista
            </button>
         </div>
         <button 
           onClick={onNewVacancy}
           className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold shadow-md hover:bg-emerald-700 transition-all">
            <Plus className="w-4 h-4" />
            Nueva Vacante
         </button>
      </div>
    </div>
  );
}
