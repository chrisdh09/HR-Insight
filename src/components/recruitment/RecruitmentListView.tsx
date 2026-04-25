import { MoreHorizontal, Star } from 'lucide-react';
import { Candidate } from '../../types';

interface RecruitmentListViewProps {
  candidates: Candidate[];
  onCandidateClick: (c: Candidate) => void;
}

export default function RecruitmentListView({ candidates, onCandidateClick }: RecruitmentListViewProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
       <table className="w-full text-left">
          <thead>
             <tr className="bg-slate-50/50">
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Candidato</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Puesto</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Etapa</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Score</th>
                <th className="px-8 py-4"></th>
             </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium">
             {candidates.map(candidate => (
               <tr key={candidate.id} className="hover:bg-slate-50 transition-colors group cursor-pointer" onClick={() => onCandidateClick(candidate)}>
                  <td className="px-8 py-4 flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400 text-[10px] group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                       {candidate.name.charAt(0)}
                     </div>
                     <div>
                        <p className="text-sm font-bold text-slate-800">{candidate.name}</p>
                        <p className="text-[10px] text-slate-400">{candidate.email}</p>
                     </div>
                  </td>
                  <td className="px-8 py-4 text-xs text-slate-600 font-bold">{candidate.role}</td>
                  <td className="px-8 py-4">
                     <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded uppercase tracking-widest">{candidate.stage}</span>
                  </td>
                  <td className="px-8 py-4">
                     <div className="flex items-center gap-2 font-mono text-sm font-bold text-emerald-600">
                        <Star className="w-3.5 h-3.5 fill-emerald-500" />
                        {candidate.score}
                     </div>
                  </td>
                  <td className="px-8 py-4 text-right">
                     <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-300 group-hover:text-slate-600 transition-colors">
                        <MoreHorizontal className="w-4 h-4" />
                     </button>
                  </td>
               </tr>
             ))}
          </tbody>
       </table>
    </div>
  );
}
