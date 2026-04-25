import { History, Target, Award, Calendar, TrendingUp, Clock } from 'lucide-react';
import { TimelineEvent } from '../../types';
import { cn } from '../../lib/utils';

interface EmployeeTimelineProps {
  timeline: TimelineEvent[];
}

export default function EmployeeTimeline({ timeline }: EmployeeTimelineProps) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
            <History className="w-5 h-5" />
          </div>
          <h4 className="font-black text-slate-800 text-sm uppercase tracking-wide">Línea de Tiempo del Colaborador</h4>
        </div>
        <button className="text-[10px] font-bold text-indigo-600 hover:underline uppercase tracking-widest">Agregar Evento</button>
      </div>

      <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
        {timeline.map((event) => (
          <div key={event.id} className="relative group">
            {/* Icon/Dot */}
            <div className={cn(
              "absolute -left-[31px] top-1 w-6 h-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center z-10 transition-transform group-hover:scale-110",
              event.type === 'recruitment' ? "bg-indigo-500" :
              event.type === 'evaluation' ? "bg-emerald-500" :
              event.type === 'vacation' ? "bg-amber-500" :
              event.type === 'promotion' ? "bg-purple-500" : "bg-slate-400"
            )}>
              {event.type === 'recruitment' && <Target className="w-3 h-3 text-white" />}
              {event.type === 'evaluation' && <Award className="w-3 h-3 text-white" />}
              {event.type === 'vacation' && <Calendar className="w-3 h-3 text-white" />}
              {event.type === 'promotion' && <TrendingUp className="w-3 h-3 text-white" />}
              {(!['recruitment', 'evaluation', 'vacation', 'promotion'].includes(event.type)) && <Clock className="w-3 h-3 text-white" />}
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-xs font-black text-slate-800 uppercase tracking-tight">{event.title}</p>
                <span className="text-[10px] font-bold text-slate-400 font-mono">{event.date}</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{event.description}</p>
              <span className={cn(
                "inline-block px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest mt-2",
                event.type === 'recruitment' ? "bg-indigo-50 text-indigo-600" :
                event.type === 'evaluation' ? "bg-emerald-50 text-emerald-600" :
                event.type === 'vacation' ? "bg-amber-50 text-amber-600" : "bg-slate-100 text-slate-600"
              )}>
                {event.type}
              </span>
            </div>
          </div>
        ))}
        {timeline.length === 0 && (
          <p className="text-xs text-slate-400 italic py-4">No hay eventos registrados en la línea de tiempo.</p>
        )}
      </div>
    </div>
  );
}
