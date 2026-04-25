import { Mail, Briefcase, Clock, Users } from 'lucide-react';
import { Employee } from '../../types';
import { cn } from '../../lib/utils';

interface ProfileHeaderProps {
  employee: Employee;
}

export default function ProfileHeader({ employee }: ProfileHeaderProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden border-t-4 border-t-emerald-500">
      <div className="p-8 flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
        <div className="relative group">
          <div className="w-32 h-32 rounded-3xl bg-slate-100 flex items-center justify-center text-4xl font-bold text-slate-400 border-4 border-white shadow-xl rotate-3 group-hover:rotate-0 transition-transform duration-300 overflow-hidden">
            {employee.avatar ? (
              <img src={employee.avatar} alt={employee.name} className="w-full h-full object-cover" />
            ) : (
              employee.name.charAt(0)
            )}
          </div>
          <div className={cn(
            "absolute -bottom-2 -right-2 w-8 h-8 rounded-full border-4 border-white flex items-center justify-center",
            employee.status === 'active' ? "bg-emerald-500" : "bg-amber-500"
          )}></div>
        </div>

        <div className="flex-1 space-y-6">
          <div>
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">{employee.name}</h2>
              <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-black uppercase tracking-widest self-center">
                ID: #{employee.id.padStart(4, '0')}
              </span>
            </div>
            <p className="text-emerald-600 font-bold flex items-center justify-center md:justify-start gap-2 mt-1">
              <Briefcase className="w-4 h-4" />
              {employee.role} • {employee.department}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-1">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center md:text-left">Email</p>
              <p className="text-sm font-bold text-slate-700 truncate">{employee.email}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center md:text-left">Antigüedad</p>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <p className="text-sm font-bold text-slate-700">3 años, 2 meses</p>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center md:text-left">Ingreso</p>
              <p className="text-sm font-bold text-slate-700">{new Date(employee.joinDate).toLocaleDateString('es-ES', { month: 'short', year: 'numeric', day: 'numeric' })}</p>
            </div>
            <div className="flex items-center justify-center md:justify-end">
              <button 
                onClick={() => alert(`Abriendo cliente de correo para: ${employee.email}`)}
                className="px-4 py-2 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl text-xs font-bold hover:bg-emerald-100 transition-all flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Enviar Mensaje
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
