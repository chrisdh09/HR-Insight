import { Smile, Users, Zap } from 'lucide-react';

export default function ClimateKPICards() {
  return (
    <div className="lg:col-span-1 space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between h-36 hover:shadow-md transition-shadow group">
         <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Agilidad Operativa</p>
            <div className="p-2 bg-emerald-50 rounded-xl group-hover:bg-emerald-100 transition-colors">
              <Zap className="text-emerald-600 w-4 h-4" />
            </div>
         </div>
         <div className="flex items-end gap-2">
            <h3 className="text-4xl font-bold text-slate-800 tracking-tighter">7.2</h3>
            <span className="text-rose-600 font-bold text-xs mb-1.5 bg-rose-50 px-1.5 py-0.5 rounded">↓ 5%</span>
         </div>
         <div className="text-[10px] text-slate-400 font-medium italic">Referencia: 8.5 (Baja Fricción)</div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between h-36 hover:shadow-md transition-shadow group">
         <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Sobrecarga Detectada</p>
            <div className="p-2 bg-rose-50 rounded-xl group-hover:bg-rose-100 transition-colors">
              <Smile className="text-rose-600 w-4 h-4" />
            </div>
         </div>
         <div className="flex items-end gap-2">
            <h3 className="text-4xl font-bold text-slate-800 tracking-tighter">32%</h3>
            <span className="text-rose-600 font-bold text-xs mb-1.5 bg-rose-50 px-1.5 py-0.5 rounded">ALTA</span>
         </div>
         <div className="text-[10px] text-slate-400 font-medium italic">Impacto en: Ingeniería, Ventas</div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between h-36 hover:shadow-md transition-shadow group">
         <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Claridad de Procesos</p>
            <div className="p-2 bg-indigo-50 rounded-xl group-hover:bg-indigo-100 transition-colors">
              <Users className="text-indigo-600 w-4 h-4" />
            </div>
         </div>
         <div className="flex items-end gap-2">
            <h3 className="text-4xl font-bold text-slate-800 tracking-tighter">64%</h3>
            <span className="text-amber-600 font-bold text-xs mb-1.5 bg-amber-50 px-1.5 py-0.5 rounded">Mejorable</span>
         </div>
         <div className="text-[10px] text-slate-400 font-medium italic">Falta definición en onboarding</div>
      </div>
    </div>
  );
}
