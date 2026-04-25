import { useState } from 'react';
import { ArrowLeft, Download, Loader2, Check } from 'lucide-react';
import { Employee, AbsenceRequest } from '../../types';
import ProfileHeader from './ProfileHeader';
import ProfileStatsBar from './ProfileStatsBar';
import HistoricalTimeline from './HistoricalTimeline';
import StrategicIndicators from './StrategicIndicators';
import FeedbackSection from './FeedbackSection';
import CompetencyAnalysis from './CompetencyAnalysis';
import RetentionRisk from './RetentionRisk';
import VacationsTracker from './VacationsTracker';
import Modal from '../ui/Modal';

interface EmployeeProfileProps {
  employee: Employee;
  absences: AbsenceRequest[];
  onBack: () => void;
}

export default function EmployeeProfile({ employee, absences, onBack }: EmployeeProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setExportComplete(true);
      setTimeout(() => setExportComplete(false), 2000);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors font-semibold text-sm group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Volver al directorio
        </button>
        
        <div className="flex gap-2">
          <button 
            onClick={() => setIsEditing(true)}
            className="flex items-center justify-center gap-2 px-4 py-1.5 border border-slate-200 rounded-md text-xs font-bold uppercase tracking-widest hover:bg-slate-50 transition-colors text-slate-600"
          >
            Editar Perfil
          </button>
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center justify-center gap-2 px-4 py-1.5 bg-slate-900 text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors disabled:opacity-50"
          >
            {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : exportComplete ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
            {isExporting ? 'Generando...' : exportComplete ? 'Completado' : 'Expediente Completo'}
          </button>
        </div>
      </div>

      <Modal isOpen={isEditing} onClose={() => setIsEditing(false)} title={`Editar Perfil: ${employee.name}`}>
        <div className="p-4 space-y-4">
          <p className="text-sm text-slate-500">Módulo de edición rápida. Los cambios se guardarán localmente.</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nombre Completo</label>
              <input type="text" defaultValue={employee.name} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Rol</label>
              <input type="text" defaultValue={employee.role} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none" />
            </div>
          </div>
          <div className="pt-4 flex gap-3">
             <button 
               onClick={() => setIsEditing(false)}
               className="flex-1 py-3 border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-colors"
             >
               Cancelar
             </button>
             <button 
               onClick={() => setIsEditing(false)}
               className="flex-1 py-3 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-lg"
             >
               Guardar Cambios
             </button>
          </div>
        </div>
      </Modal>

      <div className="space-y-0">
        <ProfileHeader employee={employee} />
        <ProfileStatsBar employee={employee} />
      </div>

      <StrategicIndicators 
        performance={employee.performance} 
        riskLevel={employee.riskLevel} 
        areasOfImprovement={employee.areasOfImprovement || []} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <HistoricalTimeline timeline={employee.timeline || []} />
          <FeedbackSection />
        </div>
        <div className="lg:col-span-4 space-y-8">
          <RetentionRisk employee={employee} />
          <CompetencyAnalysis employee={employee} />
          <VacationsTracker absences={absences} />
        </div>
      </div>

      {/* Edit Modal */}
      <Modal isOpen={isEditing} onClose={() => setIsEditing(false)} title={`Editar Perfil: ${employee.name}`}>
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Nombre</label>
              <input type="text" defaultValue={employee.name} className="w-full p-2 border rounded-lg text-sm" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Rol</label>
              <input type="text" defaultValue={employee.role} className="w-full p-2 border rounded-lg text-sm" />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">Email</label>
            <input type="email" defaultValue={employee.email} className="w-full p-2 border rounded-lg text-sm" />
          </div>
          <div className="pt-4 flex justify-end gap-2">
            <button onClick={() => setIsEditing(false)} className="px-4 py-2 border rounded-lg text-xs font-bold uppercase transition-colors hover:bg-slate-50">Cancelar</button>
            <button onClick={() => setIsEditing(false)} className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold uppercase transition-colors hover:bg-emerald-700">Guardar Cambios</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
