import { Calendar, Clock } from 'lucide-react';
import { AbsenceRequest } from '../../types';

interface VacationsTrackerProps {
  absences: AbsenceRequest[];
}

export default function VacationsTracker({ absences }: VacationsTrackerProps) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h4 className="font-black text-slate-800 text-sm flex items-center gap-2 uppercase tracking-tight">
          <Calendar className="w-4 h-4 text-emerald-600" />
          Vacaciones
        </h4>
        <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">22d Disponibles</span>
      </div>
      <div className="space-y-3">
        {absences.map((abs) => (
          <div key={abs.id} className="flex items-center justify-between text-xs py-3 border-b border-dashed border-slate-100 last:border-0">
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-slate-300" />
              <span className="text-slate-600 font-medium">{new Date(abs.startDate).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })}</span>
            </div>
            <span className="font-black text-[10px] text-slate-400 uppercase tracking-tighter bg-slate-50 px-2 py-0.5 rounded">
              {abs.status === 'approved' ? 'Aceptado' : 'Pendiente'}
            </span>
          </div>
        ))}
        {absences.length === 0 && (
          <p className="text-xs text-slate-400 italic text-center py-6 border border-dashed border-slate-100 rounded-xl">No hay historial de ausencias.</p>
        )}
      </div>
    </div>
  );
}
