import { useState, useEffect } from 'react';
import { getEmployees } from '../../services/apiService';
import { useAIInsights } from '../../hooks/useAIInsights';

// Components
import PerformanceHeader from './PerformanceHeader';
import PerformanceKPICards from './PerformanceKPICards';
import PerformanceMemberTable from './PerformanceMemberTable';
import PerformanceHistoryChart from './PerformanceHistoryChart';
import PerformanceAIAnalysis from './PerformanceAIAnalysis';
import PerformanceAssessmentView from './PerformanceAssessmentView';

const historyData = [
  { name: 'T1', global: 75, design: 80, tech: 72 },
  { name: 'T2', global: 78, design: 82, tech: 75 },
  { name: 'T3', global: 82, design: 85, tech: 80 },
  { name: 'T4', global: 84, design: 86, tech: 82 },
];

export default function PerformancePage() {
  const [view, setView] = useState<'list' | 'assessment'>('list');
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);
  const [cycleType, setCycleType] = useState<'active' | 'historical'>('active');
  const [employees, setEmployees] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);
  const { data: aiData, loading } = useAIInsights();

  useEffect(() => {
    async function loadEmployees() {
      try {
        const result = await getEmployees();
        setEmployees(result);
      } catch (error) {
        console.error('Performance page load error:', error);
        setDataError('No se pudo cargar la información de desempeño.');
      } finally {
        setLoadingData(false);
      }
    }
    loadEmployees();
  }, []);

  const selectedEmployee = employees.find(e => e.id === selectedEmployeeId);

  const employeeStatus = employees.map(e => ({
    ...e,
    status: cycleType === 'active' ? (Math.random() > 0.5 ? 'completed' : 'pending') : 'completed',
    date: cycleType === 'active' ? '15 Abr 2024' : 'Dic 2023'
  }));

  if (loadingData) {
    return (
      <div className="h-[60vh] flex items-center justify-center text-slate-500">
        Cargando datos de desempeño...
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

  if (view === 'assessment' && selectedEmployee) {
    return (
      <PerformanceAssessmentView 
        selectedEmployee={selectedEmployee} 
        onBack={() => setView('list')} 
      />
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <PerformanceHeader 
        cycleType={cycleType} 
        onCycleTypeChange={setCycleType} 
      />

      <PerformanceKPICards />

      <PerformanceMemberTable 
        employees={employeeStatus} 
        onSelectEmployee={(id) => {
          setSelectedEmployeeId(id);
          setView('assessment');
        }} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <PerformanceHistoryChart historyData={historyData} />
         <PerformanceAIAnalysis loading={loading} aiData={aiData} />
      </div>
    </div>
  );
}
