import { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, Clock, Plus, Plane, XCircle, Search, ChevronLeft, ChevronRight, UserPlus, Info, AlertCircle, TrendingUp } from 'lucide-react';
import { getEmployees, getAbsences } from '../../services/apiService';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const daysOfWeek = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const teamEvents = [
  { id: '1', name: 'Laura Martinez', type: 'vacation', start: 12, length: 5 },
  { id: '2', name: 'Carlos Ruíz', type: 'sick', start: 5, length: 2 },
  { id: '3', name: 'Ana Garcia', type: 'vacation', start: 20, length: 10 },
];

export default function VacationsPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'calendar' | 'requests'>('calendar');
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [employees, setEmployees] = useState<any[]>([]);
  const [absences, setAbsences] = useState<any[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [employeeData, absenceData] = await Promise.all([getEmployees(), getAbsences()]);
        setEmployees(employeeData);
        setAbsences(absenceData);
      } catch (error) {
        console.error('Vacations page load error:', error);
        setDataError('No se pudo cargar la información de vacaciones.');
      } finally {
        setLoadingData(false);
      }
    }

    loadData();
  }, []);

  const months = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => {
    const day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1; // Adjust to Monday start
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const handleYearChange = (year: number) => {
    setCurrentDate(new Date(year, currentDate.getMonth()));
  };

  const handleMonthChange = (month: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), month));
  };

  const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  const firstDay = getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());
  const yearOptions = Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - 2 + i);

  return (
    <div className="space-y-8">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Vacaciones y Ausencias</h1>
          <p className="text-slate-500 text-sm">Monitorea la disponibilidad y gestiona los tiempos libres del equipo.</p>
        </div>
        <div className="flex items-center gap-3">
           <div className="bg-slate-100 p-1 rounded-lg flex items-center">
              <button 
                onClick={() => setView('calendar')}
                className={cn("px-4 py-1.5 text-xs font-bold rounded-md transition-all", view === 'calendar' ? "bg-white shadow-sm text-slate-800" : "text-slate-500 hover:text-slate-700")}
              >
                Calendario
              </button>
              <button 
                onClick={() => setView('requests')}
                className={cn("px-4 py-1.5 text-xs font-bold rounded-md transition-all", view === 'requests' ? "bg-white shadow-sm text-slate-800" : "text-slate-500 hover:text-slate-700")}
              >
                Solicitudes
              </button>
           </div>
           <button 
             onClick={() => setShowRequestModal(true)}
             className="flex items-center gap-2 px-4 py-1.5 bg-emerald-600 text-white rounded-md text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm"
           >
              <Plus className="w-4 h-4" />
              Nueva Solicitud
           </button>
        </div>
      </div>

      {loadingData ? (
        <div className="h-[60vh] flex items-center justify-center text-slate-500">
          Cargando información de vacaciones...
        </div>
      ) : dataError ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-700">
          {dataError}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
           <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center">
             <Plane className="text-emerald-600 w-6 h-6" />
           </div>
           <div>
             <h3 className="text-xl font-bold text-slate-800">8</h3>
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ausentes Hoy</p>
           </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
           <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center">
             <Clock className="text-amber-600 w-6 h-6" />
           </div>
           <div>
             <h3 className="text-xl font-bold text-slate-800">12</h3>
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pendientes</p>
           </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
           <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center">
             <Calendar className="text-indigo-600 w-6 h-6" />
           </div>
           <div>
             <h3 className="text-xl font-bold text-slate-800">24</h3>
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Aprobados (Mayo)</p>
           </div>
        </div>
      </div>
        </>)}

      {/* Advanced Control & Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-[60px] -mr-16 -mt-16"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                <AlertCircle className="w-5 h-5 text-indigo-400" />
              </div>
              <h4 className="text-white font-bold text-sm tracking-tight">Restricciones Estratégicas</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">Fechas Críticas (Bloqueadas)</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10 italic">
                    <span className="text-xs text-slate-300">Cierre Semestral (Jun 25-30)</span>
                    <span className="text-[9px] font-bold text-rose-400 bg-rose-400/10 px-1.5 py-0.5 rounded border border-rose-400/20">BLOQUEADO</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10 italic">
                    <span className="text-xs text-slate-300">Lanzamiento MVP (Mayo 10-15)</span>
                    <span className="text-[9px] font-bold text-rose-400 bg-rose-400/10 px-1.5 py-0.5 rounded border border-rose-400/20">BLOQUEADO</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none">Límite por Área (Max 15%)</p>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                      <span>Ingeniería</span>
                      <span>(2/12) - OK</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[16%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                      <span>Ventas</span>
                      <span>(3/5) - EXCEDIDO</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-rose-500 w-[60%]"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h4 className="text-slate-800 font-bold text-sm tracking-tight mb-2 italic">Patrones Detectados</h4>
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex gap-3">
               <TrendingUp className="text-emerald-600 w-5 h-5 shrink-0" />
               <p className="text-[11px] text-emerald-800 leading-relaxed font-medium italic">
                 Tendencia de solicitudes los Viernes aumentó un <span className="font-bold underline decoration-2 underline-offset-2">12%</span> este trimestre. Sugerimos revisar política de "Viernes Flexibles".
               </p>
            </div>
          </div>
          <div className="pt-6 border-t border-slate-100 italic">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Impacto en Carga</p>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5, 6, 7].map(i => (
                <div key={i} className={cn("flex-1 h-8 rounded-sm", i > 5 ? "bg-amber-400 shadow-sm shadow-amber-200" : "bg-slate-100")}></div>
              ))}
            </div>
            <p className="text-[9px] text-slate-400 mt-2 font-bold uppercase tracking-wider">Projected Load: Week 18-20</p>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'calendar' ? (
          <motion.div 
            key="calendar-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Calendar UI */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
               <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-6">
                     <div className="flex items-center gap-2">
                        <select 
                          value={currentDate.getMonth()} 
                          onChange={(e) => handleMonthChange(parseInt(e.target.value))}
                          className="bg-slate-50 border-none text-xs font-bold text-slate-800 rounded-lg py-1 px-2 focus:ring-0 cursor-pointer hover:bg-slate-100 transition-colors"
                        >
                          {months.map((m, i) => <option key={m} value={i}>{m}</option>)}
                        </select>
                        <select 
                          value={currentDate.getFullYear()} 
                          onChange={(e) => handleYearChange(parseInt(e.target.value))}
                          className="bg-slate-50 border-none text-xs font-bold text-slate-500 rounded-lg py-1 px-2 focus:ring-0 cursor-pointer hover:bg-slate-100 transition-colors"
                        >
                          {yearOptions.map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                     </div>
                     <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-lg">
                        <button onClick={prevMonth} className="p-1.5 hover:bg-white hover:shadow-sm rounded transition-all"><ChevronLeft className="w-4 h-4 text-slate-400" /></button>
                        <button onClick={nextMonth} className="p-1.5 hover:bg-white hover:shadow-sm rounded transition-all"><ChevronRight className="w-4 h-4 text-slate-400" /></button>
                     </div>
                  </div>
                  <div className="flex items-center gap-4">
                     <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Vacaciones</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Médico</span>
                     </div>
                  </div>
               </div>

               <div className="grid grid-cols-7 text-center bg-slate-50/50 border-b border-slate-100">
                  {daysOfWeek.map(day => (
                    <div key={day} className="py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{day}</div>
                  ))}
               </div>

               <div className="grid grid-cols-7 relative auto-rows-fr min-h-[450px]">
                  {/* Offset empty days */}
                  {Array.from({ length: firstDay }).map((_, i) => (
                    <div key={`offset-${i}`} className="border-r border-b border-slate-100 p-2 bg-slate-50/30"></div>
                  ))}

                  {/* Real Days */}
                  {Array.from({ length: daysInMonth }).map((_, i) => (
                    <div key={i} className="border-r border-b border-slate-100 p-2 min-h-[80px] hover:bg-slate-50 transition-colors group">
                       <span className={cn(
                         "text-[11px] font-bold",
                         i + 1 === new Date().getDate() && currentDate.getMonth() === new Date().getMonth() && currentDate.getFullYear() === new Date().getFullYear()
                          ? "w-5 h-5 flex items-center justify-center bg-indigo-600 text-white rounded-full shadow-sm"
                          : "text-slate-400 group-hover:text-slate-600"
                       )}>{i + 1}</span>
                    </div>
                  ))}
               </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="requests-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
          >
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
               <h4 className="font-bold text-slate-800 text-sm">Revisiones Pendientes de Líder</h4>
               <div className="relative">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                 <input type="text" placeholder="Buscar empleado..." className="pl-9 pr-4 py-1.5 border border-slate-200 rounded-md text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 w-48 font-medium" />
               </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50">
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Empleado</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Motivo</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Duración</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">eNPS Individual</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {absences.map((req) => (
                    <tr key={req.id} className="hover:bg-slate-50/50 transition-colors group italic">
                      <td className="px-6 py-4 flex items-center gap-3">
                         <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-[11px] font-bold text-slate-400 group-hover:bg-white group-hover:shadow-sm transition-all">
                          {req.employeeName.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{req.employeeName}</p>
                          <p className="text-[10px] text-slate-400">{req.type === 'vacation' ? 'Vacaciones Anuales' : 'Incapacidad Médica'}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 p-1.5 bg-slate-50 border border-slate-100 rounded text-[10px] text-slate-500 w-fit">
                          <Info className="w-3 h-3" />
                          Nota adjunta...
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <p className="text-xs font-bold text-slate-800 leading-none">10 Días</p>
                        <p className="text-[10px] text-slate-400 mt-1">{new Date(req.startDate).toLocaleDateString()}</p>
                      </td>
                      <td className="px-6 py-4 text-center">
                         <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">+44</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                           <button 
                             onClick={() => alert(`Solicitud de ${req.employeeName} RECHAZADA.`)}
                             className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-600 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-rose-100 transition-colors"
                           >
                             <XCircle className="w-3.5 h-3.5" />
                             Rechazar
                           </button>
                           <button 
                             onClick={() => alert(`Solicitud de ${req.employeeName} APROBADA.`)}
                             className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white rounded text-[10px] font-bold uppercase tracking-widest hover:bg-emerald-700 shadow-sm transition-colors"
                           >
                             <CheckCircle2 className="w-3.5 h-3.5" />
                             Aprobar
                           </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mock Modal for Flow */}
      {showRequestModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
          >
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
               <h4 className="font-bold text-slate-800">Solicitud de Ausencia</h4>
               <button onClick={() => setShowRequestModal(false)} className="p-1 hover:bg-slate-50 rounded-full"><XCircle className="w-5 h-5 text-slate-400" /></button>
            </div>
            <div className="p-6 space-y-4">
               <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tipo de Ausencia</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm font-medium focus:ring-1 focus:ring-emerald-500 focus:outline-none">
                     <option>Vacaciones Pagadas</option>
                     <option>Permiso Personal (Sin goce)</option>
                     <option>Incapacidad Médica</option>
                  </select>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Desde</label>
                    <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm font-medium focus:ring-1 focus:ring-emerald-500 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hasta</label>
                    <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm font-medium focus:ring-1 focus:ring-emerald-500 focus:outline-none" />
                  </div>
               </div>
               <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl flex gap-3 italic">
                  <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
                  <p className="text-xs text-amber-800">Tu solicitud será enviada a tu manager directo (Elena Torres) para su revisión.</p>
               </div>
            </div>
            <div className="p-6 bg-slate-50 flex gap-3">
               <button onClick={() => setShowRequestModal(false)} className="flex-1 py-2.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors">Cancelar</button>
               <button onClick={() => setShowRequestModal(false)} className="flex-1 py-2.5 bg-emerald-600 text-white rounded-lg text-[10px] font-bold uppercase tracking-widest shadow-sm hover:bg-emerald-700 transition-all">Enviar Solicitud</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
