import { Employee, KPI, ClimateMetric, AbsenceRequest, RecruitmentFunnel } from '../types';

export const employees: Employee[] = [
  { 
    id: '1', 
    name: 'Laura Martinez', 
    role: 'Senior Developer', 
    department: 'Engineering', 
    status: 'active', 
    performance: 92, 
    email: 'laura.m@company.com', 
    joinDate: '2021-03-15',
    riskLevel: 'low',
    skills: ['React', 'TypeScript', 'Node.js', 'AWS', 'System Design'],
    areasOfImprovement: ['Public speaking', 'Delegation'],
    timeline: [
      { id: 't1', date: '2021-03-15', title: 'Ingreso a la compañía', type: 'recruitment', description: 'Contratada como Senior Developer' },
      { id: 't2', date: '2021-12-10', title: 'Evaluación Anual', type: 'evaluation', description: 'Resultado: Sobresaliente (90%)' },
      { id: 't3', date: '2022-08-05', title: 'Vacaciones Verano', type: 'vacation', description: '15 días hábiles' },
      { id: 't4', date: '2022-12-15', title: 'Evaluación Anual', type: 'evaluation', description: 'Resultado: Excepcional (95%)' },
      { id: 't5', date: '2023-01-20', title: 'Ascenso Senior II', type: 'promotion', description: 'Ajuste salarial y de responsabilidades' },
    ]
  },
  { 
    id: '2', 
    name: 'Carlos Ruíz', 
    role: 'Product Manager', 
    department: 'Product', 
    status: 'on_vacation', 
    performance: 88, 
    email: 'carlos.r@company.com', 
    joinDate: '2020-11-20',
    riskLevel: 'medium',
    skills: ['Product roadmap', 'Agile', 'Market Analysis', 'PRD writing'],
    areasOfImprovement: ['Technical understanding', 'Data analysis'],
    timeline: [
      { id: 't6', date: '2020-11-20', title: 'Ingreso a la compañía', type: 'recruitment', description: 'Product Manager Junior' },
      { id: 't7', date: '2021-11-15', title: 'Evaluación Anual', type: 'evaluation', description: 'Resultado: Cumple (85%)' },
      { id: 't8', date: '2022-05-10', title: 'Incapacidad médica', type: 'absence', description: 'Fuerte gripe, 3 días' },
      { id: 't9', date: '2023-01-10', title: 'Recibió Feedback 360', type: 'feedback', description: 'Puntos altos en comunicación' },
    ]
  },
  { 
    id: '3', 
    name: 'Ana Garcia', 
    role: 'Head of Sales', 
    department: 'Sales', 
    status: 'active', 
    performance: 95, 
    email: 'ana.g@company.com', 
    joinDate: '2019-06-10',
    riskLevel: 'low',
    skills: ['Strategic Sales', 'B2B', 'Forecasting', 'Coaching'],
    areasOfImprovement: ['Technical product knowledge'],
    timeline: [
      { id: 't10', date: '2019-06-10', title: 'Ingreso Cantaloupe', type: 'recruitment', description: 'Account Executive' },
      { id: 't11', date: '2021-01-01', title: 'Ascenso Head of Sales', type: 'promotion', description: 'Liderazgo de equipo regional' },
    ]
  },
  { 
    id: '4', 
    name: 'Diego Soto', 
    role: 'UX Designer', 
    department: 'Design', 
    status: 'away', 
    performance: 78, 
    email: 'diego.s@company.com', 
    joinDate: '2022-01-05',
    riskLevel: 'high',
    skills: ['UI Design', 'Prototyping', 'User Research', 'Figma'],
    areasOfImprovement: ['Documentation', 'Timelines'],
    timeline: [
      { id: 't12', date: '2022-01-05', title: 'Cierre Proceso Reclutamiento', type: 'recruitment', description: 'Acepta propuesta' },
    ]
  },
  { 
    id: '5', 
    name: 'Elena Torres', 
    role: 'HR Manager', 
    department: 'People', 
    status: 'active', 
    performance: 90, 
    email: 'elena.t@company.com', 
    joinDate: '2020-02-14',
    riskLevel: 'low',
    skills: ['HR Strategy', 'Compliance', 'Employee Relations', 'Payroll'],
    areasOfImprovement: ['Excel advanced'],
    timeline: [
      { id: 't13', date: '2020-02-14', title: 'First Day', type: 'recruitment', description: 'HR BP role' },
    ]
  },
];

export const dashboardKPIs: KPI[] = [
  { label: 'Total Empleados', value: 124, trend: 12, status: 'positive' },
  { label: 'Clima Org.', value: '84%', trend: 4, status: 'positive' },
  { label: 'Tasa de Rotación', value: '2.1%', trend: -1, status: 'positive' },
  { label: 'Posiciones Abiertas', value: 8, trend: 2, status: 'warning' },
];

export const climateMetrics: ClimateMetric[] = [
  { category: 'Fricción Operativa', value: 42 }, // Lower is better for friction? Or invert to "Efficiency"? 
  // Let's stick to "Score" (Higher is better, meaning LESS friction)
  { category: 'Liderazgo', value: 76 },
  { category: 'Desarrollo', value: 82 },
  { category: 'Equilibrio', value: 65 },
  { category: 'Remuneración', value: 70 },
  { category: 'Claridad Proceso', value: 55 },
  { category: 'Carga Laboral', value: 48 },
];

export const recruitmentFunnel: RecruitmentFunnel[] = [
  { stage: 'Aplicaciones', count: 150 },
  { stage: 'Screening', count: 45 },
  { stage: 'Entrevistas', count: 12 },
  { stage: 'Ofertas', count: 3 },
];

export const absences: AbsenceRequest[] = [
  { id: '1', employeeId: '2', employeeName: 'Carlos Ruíz', startDate: '2024-04-20', endDate: '2024-04-30', type: 'vacation', status: 'approved' },
  { id: '2', employeeId: '4', employeeName: 'Diego Soto', startDate: '2024-04-22', endDate: '2024-04-23', type: 'sick', status: 'approved' },
  { id: '3', employeeId: '1', employeeName: 'Laura Martinez', startDate: '2024-05-10', endDate: '2024-05-24', type: 'vacation', status: 'pending' },
];
