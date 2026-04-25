import { Search } from 'lucide-react';

interface EmployeeFiltersProps {
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  areaFilter: string;
  setAreaFilter: (val: string) => void;
  roleFilter: string;
  setRoleFilter: (val: string) => void;
  departments: string[];
  roles: string[];
}

export default function EmployeeFilters({
  searchTerm,
  setSearchTerm,
  areaFilter,
  setAreaFilter,
  roleFilter,
  setRoleFilter,
  departments,
  roles
}: EmployeeFiltersProps) {
  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center">
      <div className="relative flex-1 w-full">
         <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
         <input 
           type="text" 
           placeholder="Buscar por nombre o email..."
           value={searchTerm}
           onChange={(e) => setSearchTerm(e.target.value)}
           className="w-full pl-10 pr-4 py-2 border border-slate-100 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 text-sm font-medium"
         />
      </div>
      <div className="flex items-center gap-3 w-full md:w-auto">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Área</span>
          <select 
            value={areaFilter}
            onChange={(e) => setAreaFilter(e.target.value)}
            className="bg-slate-50 border border-slate-100 text-xs font-bold text-slate-600 px-3 py-1.5 rounded focus:outline-none"
          >
            {departments.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Rol</span>
          <select 
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="bg-slate-50 border border-slate-100 text-xs font-bold text-slate-600 px-3 py-1.5 rounded focus:outline-none"
          >
            {roles.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
}
