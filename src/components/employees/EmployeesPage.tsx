import { useState, useEffect, useMemo, FormEvent } from 'react';
import { 
  Plus, Download, Loader2, Check
} from 'lucide-react';
import { getEmployees, getAbsences } from '../../services/apiService';
import { cn } from '../../lib/utils';
import EmployeeProfile from './EmployeeProfile';
import EmployeeTable from './EmployeeTable';
import EmployeeFilters from './EmployeeFilters';
import AddEmployeeModal from './AddEmployeeModal';

export default function EmployeesPage() {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [areaFilter, setAreaFilter] = useState('Todas');
  const [roleFilter, setRoleFilter] = useState('Todos');
  const [employees, setEmployees] = useState<any[]>([]);
  const [absences, setAbsences] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [employeeData, absenceData] = await Promise.all([getEmployees(), getAbsences()]);
        setEmployees(employeeData);
        setAbsences(absenceData);
      } catch (error) {
        console.error('Employees page load error:', error);
        setDataError('No se pudo cargar la información del personal.');
      } finally {
        setLoadingData(false);
      }
    }
    loadData();
  }, []);
  
  // New employee modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);

  // Export state
  const [isExporting, setIsExporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);

  const selectedEmployee = useMemo(() => 
    employees.find((e: any) => e.id === selectedEmployeeId),
    [employees, selectedEmployeeId]
  );

  const filteredEmployees = useMemo(() => {
    return employees.filter((e: any) => {
      const matchesSearch = e.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          e.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesArea = areaFilter === 'Todas' || e.department === areaFilter;
      const matchesRole = roleFilter === 'Todos' || e.role === roleFilter;
      return matchesSearch && matchesArea && matchesRole;
    });
  }, [employees, searchTerm, areaFilter, roleFilter]);

  if (loadingData) {
    return (
      <div className="h-[60vh] flex items-center justify-center text-slate-500">
        Cargando empleados...
      </div>
    );
  }

  if (dataError) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-700">
        {dataError}
      </div>
    );
  }

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportComplete(true);
      setTimeout(() => setExportComplete(false), 2000);
    }, 1500);
  };

  const handleAddEmployee = (e: FormEvent) => {
    e.preventDefault();
    setIsAdding(true);
    setTimeout(() => {
      setIsAdding(false);
      setAdded(true);
      setTimeout(() => {
        setAdded(false);
        setIsModalOpen(false);
      }, 1500);
    }, 1500);
  };

  const departments: string[] = employees.reduce<string[]>((acc, e: any) => {
    const value = String(e.department);
    return acc.includes(value) ? acc : [...acc, value];
  }, ['Todas']);

  const roles: string[] = employees.reduce<string[]>((acc, e: any) => {
    const value = String(e.role);
    return acc.includes(value) ? acc : [...acc, value];
  }, ['Todos']);

  if (selectedEmployee) {
    const employeeAbsences = absences.filter(a => a.employeeId === selectedEmployee.id);
    return (
      <EmployeeProfile 
        employee={selectedEmployee} 
        absences={employeeAbsences} 
        onBack={() => setSelectedEmployeeId(null)} 
      />
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Gestión de Talento</h1>
          <p className="text-slate-500 text-sm">Gestiona y visualiza todos los perfiles de tu organización.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className={cn(
              "flex items-center gap-2 px-4 py-1.5 border border-slate-200 rounded-md text-xs font-bold uppercase tracking-wider transition-all",
              isExporting ? "bg-slate-50 text-slate-400" : 
              exportComplete ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
              "text-slate-500 hover:bg-slate-50"
            )}
          >
             {isExporting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : exportComplete ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
             {isExporting ? 'Exportando...' : exportComplete ? 'Exportado' : 'Exportar'}
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-1.5 bg-emerald-600 text-white rounded-md text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm" id="add-employee">
            <Plus className="w-4 h-4" />
            Nuevo Empleado
          </button>
        </div>
      </div>

      <AddEmployeeModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddEmployee}
        departments={departments}
        isAdding={isAdding}
        added={added}
      />

      <EmployeeFilters 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        areaFilter={areaFilter}
        setAreaFilter={setAreaFilter}
        roleFilter={roleFilter}
        setRoleFilter={setRoleFilter}
        departments={departments}
        roles={roles}
      />

      <EmployeeTable 
        employees={filteredEmployees}
        onSelectEmployee={setSelectedEmployeeId}
      />
    </div>
  );
}
