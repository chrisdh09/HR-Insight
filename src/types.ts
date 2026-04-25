export type View = 'dashboard' | 'employees' | 'climate' | 'performance' | 'absences' | 'recruitment' | 'insights';

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  type: 'recruitment' | 'evaluation' | 'vacation' | 'absence' | 'promotion' | 'feedback';
  description?: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  status: 'active' | 'on_vacation' | 'away';
  performance: number; // 0 to 100
  email: string;
  joinDate: string;
  avatar?: string;
  riskLevel: 'low' | 'medium' | 'high';
  areasOfImprovement: string[];
  skills: string[];
  timeline?: TimelineEvent[];
}

export interface KPI {
  label: string;
  value: string | number;
  trend: number; // percentage
  status: 'positive' | 'warning' | 'critical';
}

export interface ClimateMetric {
  category: string;
  value: number; // 0 to 100
}

export interface AbsenceRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  startDate: string;
  endDate: string;
  type: 'vacation' | 'sick' | 'personal';
  status: 'pending' | 'approved' | 'rejected';
}

export interface RecruitmentFunnel {
  stage: string;
  count: number;
}

export type CandidateStage = 'aplicó' | 'entrevista' | 'prueba' | 'oferta' | 'descartado';

export interface HistoryLog {
  date: string;
  user: string;
  from: CandidateStage | 'inicio';
  to: CandidateStage;
  comment?: string;
}

export interface AIAssessment {
  score: number;
  recommendation: 'Apto' | 'No Apto' | 'Potencial';
  justification: string;
}

export interface OfferDetails {
  salary: number;
  benefits: string[];
  exceedsBudget: boolean;
}

export interface Candidate {
  id: string;
  name: string;
  role: string;
  stage: CandidateStage;
  score: number;
  email: string;
  appliedDate: string;
  notes: string[];
  history: HistoryLog[];
  aiAssessment?: AIAssessment;
  offer?: OfferDetails;
  rejectionReason?: string;
  cvUrl?: string;
  assignedUser?: string;
}
