import { Plus } from 'lucide-react';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { Candidate, CandidateStage } from '../../types';
import CandidateCard from './CandidateCard';

interface KanbanColumnProps {
  key?: string;
  stage: { id: CandidateStage; label: string; color: string };
  candidates: Candidate[];
  onCardClick: (c: Candidate) => void;
}

export default function KanbanColumn({ stage, candidates, onCardClick }: KanbanColumnProps) {
  const { setNodeRef } = useSortable({
    id: stage.id,
    data: { type: 'column', stageId: stage.id },
  });

  return (
    <div className="flex flex-col h-full min-h-[600px]">
      <div className="flex items-center justify-between mb-4 px-2">
         <div className="flex items-center gap-2">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-widest">{stage.label}</h4>
            <span className="bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full text-[10px] font-bold">{candidates.length}</span>
         </div>
         <Plus className="w-4 h-4 text-slate-300 hover:text-slate-500 cursor-pointer" />
      </div>

      <div ref={setNodeRef} className="bg-slate-50/50 p-3 rounded-2xl flex-1 space-y-3 border-2 border-dashed border-transparent hover:border-slate-200 transition-colors">
         <SortableContext items={candidates.map(c => c.id)} strategy={verticalListSortingStrategy}>
            {candidates.map((candidate) => (
              <CandidateCard 
                key={candidate.id} 
                candidate={candidate} 
                onClick={() => onCardClick(candidate)} 
              />
            ))}
         </SortableContext>
         
         {candidates.length === 0 && (
           <div className="h-24 flex items-center justify-center border border-dashed border-slate-200 rounded-xl">
              <span className="text-[10px] text-slate-400 font-medium italic">Sin candidatos</span>
           </div>
         )}
      </div>
    </div>
  );
}
