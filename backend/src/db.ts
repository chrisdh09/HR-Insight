import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';

const envPath = path.resolve(__dirname, '../.env');
dotenv.config({ path: envPath });

const MYSQL_HOST = process.env.MYSQL_HOST || '127.0.0.1';
const MYSQL_PORT = Number(process.env.MYSQL_PORT || '3306');
const MYSQL_USER = process.env.MYSQL_USER || 'root';
const MYSQL_PASSWORD = process.env.MYSQL_PASSWORD || 'root';
const MYSQL_DATABASE = process.env.MYSQL_DATABASE || 'hr_insight';

if (!MYSQL_USER) {
  throw new Error('MYSQL_USER is required in backend/.env');
}

const pool = mysql.createPool({
  host: MYSQL_HOST,
  port: MYSQL_PORT,
  user: MYSQL_USER,
  password: MYSQL_PASSWORD,
  database: MYSQL_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: true,
});

export function getPool() {
  return pool;
}

export async function ensureDatabase() {
  const connection = await mysql.createConnection({
    host: MYSQL_HOST,
    port: MYSQL_PORT,
    user: MYSQL_USER,
    password: MYSQL_PASSWORD,
  });

  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${MYSQL_DATABASE}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`);
  await connection.end();
}

export async function initDb() {
  await ensureDatabase();
  await pool.query('SELECT 1');
}

export async function ensureSchema() {
  const connection = await pool.getConnection();

  try {
    await connection.query(`
      CREATE TABLE IF NOT EXISTS employees (
        id VARCHAR(36) PRIMARY KEY,
        name VARCHAR(120) NOT NULL,
        role VARCHAR(80) NOT NULL,
        department VARCHAR(80) NOT NULL,
        status VARCHAR(20) NOT NULL,
        performance INT NOT NULL,
        email VARCHAR(120) NOT NULL,
        join_date DATE NOT NULL,
        risk_level VARCHAR(20) NOT NULL,
        skills JSON NOT NULL,
        areas_of_improvement JSON NOT NULL
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS timeline_events (
        id VARCHAR(36) PRIMARY KEY,
        employee_id VARCHAR(36) NOT NULL,
        date DATE NOT NULL,
        title VARCHAR(150) NOT NULL,
        type VARCHAR(20) NOT NULL,
        description TEXT,
        FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS absence_requests (
        id VARCHAR(36) PRIMARY KEY,
        employee_id VARCHAR(36) NOT NULL,
        start_date DATE NOT NULL,
        end_date DATE NOT NULL,
        type VARCHAR(20) NOT NULL,
        status VARCHAR(20) NOT NULL,
        FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS kpis (
        label VARCHAR(120) PRIMARY KEY,
        value VARCHAR(50) NOT NULL,
        trend INT NOT NULL,
        status VARCHAR(20) NOT NULL
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS climate_metrics (
        category VARCHAR(120) PRIMARY KEY,
        value INT NOT NULL
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
  } finally {
    connection.release();
  }
}

export async function seedDatabase() {
  const connection = await pool.getConnection();

  try {
    await connection.query('SET FOREIGN_KEY_CHECKS = 0');
    await connection.query('DELETE FROM timeline_events');
    await connection.query('DELETE FROM absence_requests');
    await connection.query('DELETE FROM employees');
    await connection.query('DELETE FROM kpis');
    await connection.query('DELETE FROM climate_metrics');
    await connection.query('SET FOREIGN_KEY_CHECKS = 1');

    const employees = [
      {
        id: '1',
        name: 'Laura Martinez',
        role: 'Senior Developer',
        department: 'Engineering',
        status: 'active',
        performance: 92,
        email: 'laura.m@company.com',
        join_date: '2021-03-15',
        risk_level: 'low',
        skills: ['React', 'TypeScript', 'Node.js', 'AWS', 'System Design'],
        areas_of_improvement: ['Public speaking', 'Delegation'],
        timeline: [
          { id: 't1', date: '2021-03-15', title: 'Ingreso a la compañía', type: 'recruitment', description: 'Contratada como Senior Developer' },
          { id: 't2', date: '2021-12-10', title: 'Evaluación Anual', type: 'evaluation', description: 'Resultado: Sobresaliente (90%)' },
          { id: 't3', date: '2022-08-05', title: 'Vacaciones Verano', type: 'vacation', description: '15 días hábiles' },
          { id: 't4', date: '2022-12-15', title: 'Evaluación Anual', type: 'evaluation', description: 'Resultado: Excepcional (95%)' },
          { id: 't5', date: '2023-01-20', title: 'Ascenso Senior II', type: 'promotion', description: 'Ajuste salarial y de responsabilidades' },
        ],
      },
      {
        id: '2',
        name: 'Carlos Ruíz',
        role: 'Product Manager',
        department: 'Product',
        status: 'on_vacation',
        performance: 88,
        email: 'carlos.r@company.com',
        join_date: '2020-11-20',
        risk_level: 'medium',
        skills: ['Product roadmap', 'Agile', 'Market Analysis', 'PRD writing'],
        areas_of_improvement: ['Technical understanding', 'Data analysis'],
        timeline: [
          { id: 't6', date: '2020-11-20', title: 'Ingreso a la compañía', type: 'recruitment', description: 'Product Manager Junior' },
          { id: 't7', date: '2021-11-15', title: 'Evaluación Anual', type: 'evaluation', description: 'Resultado: Cumple (85%)' },
          { id: 't8', date: '2022-05-10', title: 'Incapacidad médica', type: 'absence', description: 'Fuerte gripe, 3 días' },
          { id: 't9', date: '2023-01-10', title: 'Recibió Feedback 360', type: 'feedback', description: 'Puntos altos en comunicación' },
        ],
      },
      {
        id: '3',
        name: 'Ana Garcia',
        role: 'Head of Sales',
        department: 'Sales',
        status: 'active',
        performance: 95,
        email: 'ana.g@company.com',
        join_date: '2019-06-10',
        risk_level: 'low',
        skills: ['Strategic Sales', 'B2B', 'Forecasting', 'Coaching'],
        areas_of_improvement: ['Technical product knowledge'],
        timeline: [
          { id: 't10', date: '2019-06-10', title: 'Ingreso Cantaloupe', type: 'recruitment', description: 'Account Executive' },
          { id: 't11', date: '2021-01-01', title: 'Ascenso Head of Sales', type: 'promotion', description: 'Liderazgo de equipo regional' },
        ],
      },
      {
        id: '4',
        name: 'Diego Soto',
        role: 'UX Designer',
        department: 'Design',
        status: 'away',
        performance: 78,
        email: 'diego.s@company.com',
        join_date: '2022-01-05',
        risk_level: 'high',
        skills: ['UI Design', 'Prototyping', 'User Research', 'Figma'],
        areas_of_improvement: ['Documentation', 'Timelines'],
        timeline: [
          { id: 't12', date: '2022-01-05', title: 'Cierre Proceso Reclutamiento', type: 'recruitment', description: 'Acepta propuesta' },
        ],
      },
      {
        id: '5',
        name: 'Elena Torres',
        role: 'HR Manager',
        department: 'People',
        status: 'active',
        performance: 90,
        email: 'elena.t@company.com',
        join_date: '2020-02-14',
        risk_level: 'low',
        skills: ['HR Strategy', 'Compliance', 'Employee Relations', 'Payroll'],
        areas_of_improvement: ['Excel advanced'],
        timeline: [
          { id: 't13', date: '2020-02-14', title: 'First Day', type: 'recruitment', description: 'HR BP role' },
        ],
      },
    ];

    const absences = [
      { id: '1', employeeId: '2', start_date: '2024-04-20', end_date: '2024-04-30', type: 'vacation', status: 'approved' },
      { id: '2', employeeId: '4', start_date: '2024-04-22', end_date: '2024-04-23', type: 'sick', status: 'approved' },
      { id: '3', employeeId: '1', start_date: '2024-05-10', end_date: '2024-05-24', type: 'vacation', status: 'pending' },
    ];

    const kpis = [
      { label: 'Total Empleados', value: '124', trend: 12, status: 'positive' },
      { label: 'Clima Org.', value: '84%', trend: 4, status: 'positive' },
      { label: 'Tasa de Rotación', value: '2.1%', trend: -1, status: 'positive' },
      { label: 'Posiciones Abiertas', value: '8', trend: 2, status: 'warning' },
    ];

    const climateMetrics = [
      { category: 'Fricción Operativa', value: 42 },
      { category: 'Liderazgo', value: 76 },
      { category: 'Desarrollo', value: 82 },
      { category: 'Equilibrio', value: 65 },
      { category: 'Remuneración', value: 70 },
      { category: 'Claridad Proceso', value: 55 },
      { category: 'Carga Laboral', value: 48 },
    ];

    for (const employee of employees) {
      await connection.query(
        `INSERT INTO employees (id, name, role, department, status, performance, email, join_date, risk_level, skills, areas_of_improvement)
         VALUES (:id, :name, :role, :department, :status, :performance, :email, :join_date, :risk_level, :skills, :areas_of_improvement)`,
        {
          id: employee.id,
          name: employee.name,
          role: employee.role,
          department: employee.department,
          status: employee.status,
          performance: employee.performance,
          email: employee.email,
          join_date: employee.join_date,
          risk_level: employee.risk_level,
          skills: JSON.stringify(employee.skills),
          areas_of_improvement: JSON.stringify(employee.areas_of_improvement),
        }
      );

      for (const event of employee.timeline) {
        await connection.query(
          `INSERT INTO timeline_events (id, employee_id, date, title, type, description)
           VALUES (:id, :employee_id, :date, :title, :type, :description)`,
          {
            id: event.id,
            employee_id: employee.id,
            date: event.date,
            title: event.title,
            type: event.type,
            description: event.description || '',
          }
        );
      }
    }

    for (const absence of absences) {
      await connection.query(
        `INSERT INTO absence_requests (id, employee_id, start_date, end_date, type, status)
         VALUES (:id, :employee_id, :start_date, :end_date, :type, :status)`,
        {
          id: absence.id,
          employee_id: absence.employeeId,
          start_date: absence.start_date,
          end_date: absence.end_date,
          type: absence.type,
          status: absence.status,
        }
      );
    }

    for (const kpi of kpis) {
      await connection.query(
        `INSERT INTO kpis (label, value, trend, status) VALUES (:label, :value, :trend, :status)`,
        kpi
      );
    }

    for (const metric of climateMetrics) {
      await connection.query(
        `INSERT INTO climate_metrics (category, value) VALUES (:category, :value)`,
        metric
      );
    }
  } finally {
    connection.release();
  }
}
