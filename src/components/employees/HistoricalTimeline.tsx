import { Briefcase, Award, Plane, AlertCircle, TrendingUp, Calendar } from 'lucide-react';
import { TimelineEvent } from '../../types';
import { cn } from '../../lib/utils';

interface HistoricalTimelineProps {
  timeline: TimelineEvent[];
}

const getIcon = (type: string) => {
  switch (type) {
    case 'recruitment': return <Briefcase className="w-3.5 h-3.5" />;
    case 'evaluation': return <Award className="w-3.5 h-3.5" />;
    case 'vacation': return <Plane className="w-3.5 h-3.5" />;
    case 'absence': return <AlertCircle className="w-3.5 h-3.5" />;
    case 'promotion': return <TrendingUp className="w-3.5 h-3.5" />;
    default: return <Calendar className="w-3.5 h-3.5" />;
  }
};

const getColor = (type: string) => {
  switch (type) {
    case 'recruitment': return 'bg-slate-100 text-slate-600 border-slate-200';
    case 'evaluation': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
    case 'vacation': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
    case 'absence': return 'bg-rose-50 text-rose-600 border-rose-100';
    case 'promotion': return 'bg-amber-50 text-amber-600 border-amber-100';
    default: return 'bg-slate-50 text-slate-500 border-slate-100';
  }
};

export default function HistoricalTimeline({ timeline }: HistoricalTimelineProps) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h4 className="font-bold text-slate-800 text-sm tracking-tight">Línea de Tiempo del Colaborador</h4>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Historial Unificado</p>
        </div>
      </div>

      <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-slate-200 before:via-slate-200 before:to-transparent">
        {timeline.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((item) => (
          <div key={item.id} className="relative flex items-start gap-6 group">
            <div className={cn(
               "relative z-10 flex items-center justify-center w-10 h-10 rounded-xl border shadow-sm transition-all group-hover:scale-110",
               getColor(item.type)
            )}>
               {getIcon(item.type)}
            </div>
            <div className="flex-1 pt-1.5">
               <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-1">
                  <h5 className="font-bold text-slate-800 text-sm">{item.title}</h5>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                    {new Date(item.date).toLocaleDateString('es-ES', { month: 'short', year: 'numeric', day: 'numeric' })}
                  </span>
               </div>
               <p className="text-xs text-slate-500 leading-relaxed font-medium italic">
                 {item.description}
               </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
