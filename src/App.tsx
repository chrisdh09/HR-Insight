/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { View } from './types';
import Shell from './components/layout/Shell';
import DashboardPage from './components/dashboard/DashboardPage';
import EmployeesPage from './components/employees/EmployeesPage';
import ClimatePage from './components/climate/ClimatePage';
import PerformancePage from './components/performance/PerformancePage';
import VacationsPage from './components/vacations/VacationsPage';
import RecruitmentPage from './components/recruitment/RecruitmentPage';
import AIInsightsPage from './components/insights/AIInsightsPage';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardPage />;
      case 'employees':
        return <EmployeesPage />;
      case 'climate':
        return <ClimatePage />;
      case 'performance':
        return <PerformancePage />;
      case 'absences':
        return <VacationsPage />;
      case 'recruitment':
        return <RecruitmentPage />;
      case 'insights':
        return <AIInsightsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <Shell currentView={currentView} onViewChange={setCurrentView}>
      {renderView()}
    </Shell>
  );
}
