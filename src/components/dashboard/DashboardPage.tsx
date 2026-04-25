import { useState, useEffect } from 'react';
import { getDashboardData } from '../../services/apiService';
import { getAIHRInsights } from '../../lib/groq';

// Components
import DashboardHeader from './DashboardHeader';
import ExecutiveAIPriority from './ExecutiveAIPriority';
import SheetSyncControl from './SheetSyncControl';
import DashboardKPIContainer from './DashboardKPIContainer';
import DashboardRiskAlerts from './DashboardRiskAlerts';
import DashboardCharts from './DashboardCharts';

const climateEvolutionData = [
  { month: 'Ene', value: 7.8 },
  { month: 'Feb', value: 8.2 },
  { month: 'Mar', value: 8.5 },
  { month: 'Abr', value: 8.8 },
];

export default function DashboardPage() {
  const [dashboardKPIs, setDashboardKPIs] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [climateMetrics, setClimateMetrics] = useState<any[]>([]);
  const [dataError, setDataError] = useState<string | null>(null);
  const [loadingData, setLoadingData] = useState(true);
  const [aiInsight, setAiInsight] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInsights() {
      try {
        const result = await getAIHRInsights();
        setAiInsight(result);
      } catch (error) {
        console.error('Dashboard AI Error:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchInsights();

    async function fetchData() {
      try {
        setLoadingData(true);
        const result = await getDashboardData();
        setDashboardKPIs(result.dashboardKPIs);
        setEmployees(result.employees);
        setClimateMetrics(result.climateMetrics);
      } catch (error) {
        console.error('Dashboard data error:', error);
        setDataError('No se pudo cargar la información del panel desde el servidor.');
      } finally {
        setLoadingData(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="space-y-8 pb-10 animate-in fade-in duration-700">
      <DashboardHeader loading={loading} aiInsight={aiInsight} />
      
      <div className="space-y-6">
        <SheetSyncControl />
        <ExecutiveAIPriority loading={loading} aiInsight={aiInsight} />
      </div>

      {dataError && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {dataError}
        </div>
      )}

      <DashboardKPIContainer dashboardKPIs={dashboardKPIs} />

      <DashboardRiskAlerts 
        loading={loading} 
        aiInsight={aiInsight} 
        employees={employees} 
      />

      <DashboardCharts 
        climateEvolutionData={climateEvolutionData} 
        climateMetrics={climateMetrics} 
      />
    </div>
  );
}
