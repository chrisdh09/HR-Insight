import { ArrowLeft } from 'lucide-react';
import { Employee } from '../../types';
import { cn } from '../../lib/utils';

interface EmployeeTableProps {
  employees: Employee[];
  onSelectEmployee: (id: string) => void;
}

export default function EmployeeTable({ employees, onSelectEmployee }: EmployeeTableProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50">
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nombre</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Departamento / Rol</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Antigüedad</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Score / Riesgo</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-800 font-medium">
            {employees.map((employee) => (
              <tr 
                key={employee.id} 
                onClick={() => onSelectEmployee(employee.id)}
                className="hover:bg-slate-50/50 transition-colors cursor-pointer group"
              >
                <td className="px-6 py-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                    {employee.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{employee.name}</p>
                    <p className="text-[10px] text-slate-400">{employee.email}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-xs font-bold text-slate-700 uppercase tracking-widest">{employee.department}</p>
                  <p className="text-[10px] text-slate-400 font-medium">{employee.role}</p>
                </td>
                <td className="px-6 py-4">
                  <span className="text-[11px] text-slate-500 font-bold uppercase tracking-tighter">
                    {Math.floor(Math.random() * 5) + 1} Años
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                       <span className={cn(
                         "px-2 py-0.5 rounded text-[10px] font-bold",
                         employee.performance >= 90 ? "bg-emerald-100 text-emerald-700" : 
                         employee.performance >= 80 ? "bg-indigo-100 text-indigo-700" : "bg-amber-100 text-amber-700"
                       )}>
                         {employee.performance}%
                       </span>
                       <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={cn("h-full transition-all duration-700", employee.performance >= 90 ? "bg-emerald-500" : "bg-indigo-500")} 
                            style={{ width: `${employee.performance}%` }}
                          ></div>
                       </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                       <div className={cn(
                         "w-1.5 h-1.5 rounded-full",
                         employee.riskLevel === 'low' ? "bg-emerald-500" : 
                         employee.riskLevel === 'medium' ? "bg-amber-500" : "bg-rose-500"
                       )}></div>
                       <span className="text-[9px] font-bold text-slate-400 border-b border-transparent group-hover:border-slate-200 transition-all uppercase tracking-tighter">
                          Riesgo {employee.riskLevel === 'low' ? 'Bajo' : employee.riskLevel === 'medium' ? 'Medio' : 'Crítico'}
                       </span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                    <button className="p-1.5 hover:bg-slate-100 rounded-md text-slate-400 hover:text-emerald-600 transition-all">
                      <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                    </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
