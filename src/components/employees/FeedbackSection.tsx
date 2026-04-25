import { MessageSquare } from 'lucide-react';

export default function FeedbackSection() {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h4 className="font-black text-slate-800 text-sm uppercase tracking-wide">Feedback & Observaciones</h4>
        </div>
        <button className="text-[10px] font-bold text-purple-600 hover:underline uppercase tracking-widest">Nuevo Feedback</button>
      </div>
      <div className="space-y-4">
        <div className="p-5 bg-purple-50/20 rounded-2xl border border-purple-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
            <MessageSquare className="w-12 h-12 text-purple-600" />
          </div>
          <p className="text-sm text-slate-700 italic relative z-10 leading-relaxed">"Demuestra una excelente capacidad técnica y siempre está dispuesto a mentorizar a los nuevos miembros del equipo."</p>
          <div className="flex items-center gap-2 mt-4">
            <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center text-[10px] font-bold text-purple-600 uppercase">ET</div>
            <p className="text-[10px] text-purple-600 font-black uppercase tracking-widest">Manager Directo • Dic 2023</p>
          </div>
        </div>
        <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
          <p className="text-sm text-slate-600 italic leading-relaxed">"Gran comunicador, aunque podría mejorar un poco en la puntualidad de los reportes diarios."</p>
          <p className="text-[10px] text-slate-400 font-black mt-3 uppercase tracking-widest">— Feedback Anónimo • Oct 2023</p>
        </div>
      </div>
    </div>
  );
}
