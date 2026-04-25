const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) {
    const message = await response.text();
    throw new Error(`API request failed (${response.status}): ${message}`);
  }
  return response.json() as Promise<T>;
}

export async function getDashboardData() {
  return request<{ dashboardKPIs: any[]; employees: any[]; climateMetrics: any[]; absences: any[] }>('/api/dashboard/');
}

export async function getEmployees() {
  return request<any[]>('/api/employees/');
}

export async function getClimateMetrics() {
  return request<any[]>('/api/climate-metrics/');
}

export async function getAbsences() {
  return request<any[]>('/api/absences/');
}
