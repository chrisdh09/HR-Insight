import { GripVertical, Star, MessageSquare, FileText } from 'lucide-react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Candidate } from '../../types';
import { cn } from '../../lib/utils';

interface CandidateCardProps {
  key?: string;
  candidate: Candidate;
  isOverlay?: boolean;
  onClick?: () => void;
}

export default function CandidateCard({ candidate, isOverlay, onClick }: CandidateCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: candidate.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3 cursor-grab active:cursor-grabbing hover:border-emerald-300 transition-colors group",
        isDragging && "opacity-30",
        isOverlay && "shadow-xl border-emerald-500 scale-105 rotate-2"
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center font-bold text-slate-300 text-[10px]">
             {candidate.name.charAt(0)}
           </div>
           <div>
             <h5 className="text-xs font-bold text-slate-800 leading-none">{candidate.name}</h5>
             <p className="text-[10px] text-slate-400 mt-1">{candidate.role}</p>
           </div>
        </div>
        <div {...attributes} {...listeners} className="p-1 hover:bg-slate-50 rounded cursor-move">
           <GripVertical className="w-3 h-3 text-slate-300" />
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-50">
         <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
            <span className="text-[10px] font-bold text-slate-600">{candidate.score}</span>
         </div>
         <div className="flex items-center gap-2 text-slate-300">
            <MessageSquare className="w-3 h-3" />
            <FileText className="w-3 h-3" />
         </div>
      </div>
    </div>
  );
}
