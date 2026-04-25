import { Router } from 'express';
import { getPool } from './db';
import { RowDataPacket } from 'mysql2';

const router = Router();

type TimelineItem = {
  id: string;
  date: string;
  title: string;
  type: string;
  description: string;
};

type EmployeeRecord = {
  id: string;
  name: string;
  role: string;
  department: string;
  status: string;
  performance: number;
  email: string;
  join_date: string;
  risk_level: string;
  skills: unknown[];
  areas_of_improvement: unknown[];
  timeline: TimelineItem[];
};

function parseJsonField(value: unknown) {
  if (typeof value === 'string') {
    try {
      return JSON.parse(value);
    } catch {
      return [];
    }
  }
  return value;
}

function formatEmployee(row: RowDataPacket): EmployeeRecord {
  return {
    id: row.id,
    name: row.name,
    role: row.role,
    department: row.department,
    status: row.status,
    performance: Number(row.performance),
    email: row.email,
    join_date: row.join_date instanceof Date ? row.join_date.toISOString().slice(0, 10) : row.join_date,
    risk_level: row.risk_level,
    skills: parseJsonField(row.skills) || [],
    areas_of_improvement: parseJsonField(row.areas_of_improvement) || [],
    timeline: [],
  };
}

function formatTimeline(row: RowDataPacket) {
  return {
    id: row.id,
    date: row.date instanceof Date ? row.date.toISOString().slice(0, 10) : row.date,
    title: row.title,
    type: row.type,
    description: row.description,
  };
}

router.get('/employees', async (req, res) => {
  const pool = getPool();
  const [employeesRows] = await pool.query<RowDataPacket[]>('SELECT * FROM employees ORDER BY name');
  const [timelineRows] = await pool.query<RowDataPacket[]>('SELECT * FROM timeline_events ORDER BY date');

  const timelineByEmployee = new Map<string, TimelineItem[]>();
  for (const row of timelineRows) {
    const formatted = formatTimeline(row);
    const existing = timelineByEmployee.get(row.employee_id) || [];
    existing.push(formatted);
    timelineByEmployee.set(row.employee_id, existing);
  }

  const employees = employeesRows.map((row) => {
    const employee = formatEmployee(row);
    employee.timeline = timelineByEmployee.get(row.id) || [];
    return employee;
  });

  res.json(employees);
});

router.get('/climate-metrics', async (req, res) => {
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>('SELECT * FROM climate_metrics ORDER BY category');
  res.json(rows.map((row) => ({ category: row.category, value: Number(row.value) })));
});

router.get('/absences', async (req, res) => {
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT a.id, a.employee_id AS employeeId, e.name AS employeeName, a.start_date, a.end_date, a.type, a.status
     FROM absence_requests a
     LEFT JOIN employees e ON e.id = a.employee_id
     ORDER BY a.start_date DESC`
  );

  res.json(rows.map((row) => ({
    id: row.id,
    employeeId: row.employeeId,
    employeeName: row.employeeName,
    start_date: row.start_date instanceof Date ? row.start_date.toISOString().slice(0, 10) : row.start_date,
    end_date: row.end_date instanceof Date ? row.end_date.toISOString().slice(0, 10) : row.end_date,
    type: row.type,
    status: row.status,
  })));
});

router.get('/dashboard', async (req, res) => {
  const pool = getPool();
  const [kpiRows] = await pool.query<RowDataPacket[]>('SELECT * FROM kpis');
  const [climateRows] = await pool.query<RowDataPacket[]>('SELECT * FROM climate_metrics');
  const [employeeRows] = await pool.query<RowDataPacket[]>('SELECT * FROM employees ORDER BY name');
  const [timelineRows] = await pool.query<RowDataPacket[]>('SELECT * FROM timeline_events ORDER BY date');
  const [absenceRows] = await pool.query<RowDataPacket[]>(
    `SELECT a.id, a.employee_id AS employeeId, e.name AS employeeName, a.start_date, a.end_date, a.type, a.status
     FROM absence_requests a
     LEFT JOIN employees e ON e.id = a.employee_id`
  );

  const timelineByEmployee = new Map<string, TimelineItem[]>();
  for (const row of timelineRows) {
    const formatted = formatTimeline(row);
    const existing = timelineByEmployee.get(row.employee_id) || [];
    existing.push(formatted);
    timelineByEmployee.set(row.employee_id, existing);
  }

  const employees = employeeRows.map((row) => {
    const employee = formatEmployee(row);
    employee.timeline = timelineByEmployee.get(row.id) || [];
    return employee;
  });

  const dashboardKPIs = kpiRows.map((row) => ({
    label: row.label,
    value: row.value,
    trend: Number(row.trend),
    status: row.status,
  }));

  const climateMetrics = climateRows.map((row) => ({ category: row.category, value: Number(row.value) }));
  const absences = absenceRows.map((row) => ({
    id: row.id,
    employeeId: row.employeeId,
    employeeName: row.employeeName,
    start_date: row.start_date instanceof Date ? row.start_date.toISOString().slice(0, 10) : row.start_date,
    end_date: row.end_date instanceof Date ? row.end_date.toISOString().slice(0, 10) : row.end_date,
    type: row.type,
    status: row.status,
  }));

  res.json({ dashboardKPIs, climateMetrics, employees, absences });
});

export default router;
