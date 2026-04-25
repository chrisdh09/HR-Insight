import { useState, useEffect, FormEvent } from 'react';
import { getClimateMetrics } from '../../services/apiService';
import { useAIInsights } from '../../hooks/useAIInsights';

// Components
import ClimateHeader from './ClimateHeader';
import ClimateKPICards from './ClimateKPICards';
import ClimateRadar from './ClimateRadar';
import ClimateAIAnalysis from './ClimateAIAnalysis';
import DepartmentClimateTable from './DepartmentClimateTable';
import ClimateSurveyModal from './ClimateSurveyModal';

const departmentClimate = [
  { dept: 'Ingeniería', score: 8.2, trend: '+0.2', status: 'optimal' },
  { dept: 'Diseño', score: 9.1, trend: '+0.5', status: 'high' },
  { dept: 'Ventas', score: 7.2, trend: '-0.4', status: 'warning' },
  { dept: 'Producto', score: 8.5, trend: '+0.1', status: 'optimal' },
  { dept: 'RH', score: 8.8, trend: '0.0', status: 'high' },
];

export default function ClimatePage() {
  const [climateMetrics, setClimateMetrics] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);
  const { data: aiData, loading } = useAIInsights();

  useEffect(() => {
    async function loadClimateMetrics() {
      try {
        const result = await getClimateMetrics();
        setClimateMetrics(result);
      } catch (error) {
        console.error('Climate page load error:', error);
        setDataError('No se pudo cargar los datos de clima.');
      } finally {
        setLoadingData(false);
      }
    }

    loadClimateMetrics();
  }, []);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [created, setCreated] = useState(false);

  // Download state
  const [isDownloading, setIsDownloading] = useState(false);

  const handleCreateSurvey = (e: FormEvent) => {
    e.preventDefault();
    setIsCreating(true);
    setTimeout(() => {
      setIsCreating(false);
      setCreated(true);
      setTimeout(() => {
        setCreated(false);
        setIsModalOpen(false);
      }, 1500);
    }, 1500);
  };

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => setIsDownloading(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <ClimateHeader onNewSurvey={() => setIsModalOpen(true)} />

      <ClimateSurveyModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateSurvey}
        isCreating={isCreating}
        created={created}
      />

      {loadingData ? (
        <div className="h-[260px] flex items-center justify-center text-slate-500">Cargando métricas de clima...</div>
      ) : dataError ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-700">{dataError}</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <ClimateKPICards />
          <ClimateRadar climateMetrics={climateMetrics} />
        </div>
      )}

      <ClimateAIAnalysis loading={loading} aiData={aiData} />

      <DepartmentClimateTable 
        departmentClimate={departmentClimate}
        isDownloading={isDownloading}
        onDownload={handleDownload}
      />
    </div>
  );
}
