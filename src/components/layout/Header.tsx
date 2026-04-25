import { useState } from 'react';
import { Bell, Search, FileText, Check, Clock, AlertTriangle, Loader2 } from 'lucide-react';
import { View } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentView: View;
}

const viewLabels: Record<View, string> = {
  dashboard: 'Vista General',
  employees: 'Directorio',
  climate: 'Cultura y Bienestar',
  performance: 'Rendimiento',
  absences: 'Disponibilidad',
  recruitment: 'Vacantes',
  insights: 'Análisis Crítico'
};

const notifications = [
  { id: 1, title: 'Nueva Evaluación', desc: 'Ana Garcia envió su autoevaluación.', time: 'Hace 5 min', type: 'info', icon: FileText, color: 'text-blue-500 bg-blue-50' },
  { id: 2, title: 'Riesgo Detectado', desc: 'Tendencia de rotación alta en IT.', time: 'Hace 1 hora', type: 'warning', icon: AlertTriangle, color: 'text-amber-500 bg-amber-50' },
  { id: 3, title: 'Encuesta Finalizada', desc: 'Q1 Engagement alcanzó 95% participación.', time: 'Hace 2 horas', type: 'success', icon: Check, color: 'text-emerald-500 bg-emerald-50' },
];

export default function Header({ currentView }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);

  const handleGenerateReport = () => {
    setIsGeneratingReport(true);
    setTimeout(() => {
      setIsGeneratingReport(false);
      setReportSuccess(true);
      setTimeout(() => setReportSuccess(false), 3000);
    }, 2000);
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <span className="text-slate-400 text-sm">Dashboard</span>
        <span className="text-slate-300">/</span>
        <span className="font-medium text-slate-800 text-sm">{viewLabels[currentView]}</span>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative">
          <div className="relative group">
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 border-2 border-white rounded-full"></span>
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className={cn(
                "p-2 rounded-lg transition-all",
                showNotifications ? "bg-slate-100 text-slate-800" : "hover:bg-slate-50 text-slate-400 group-hover:text-slate-600"
              )}
            >
              <Bell className="w-5 h-5" />
            </button>
          </div>

          <AnimatePresence>
            {showNotifications && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 overflow-hidden"
                >
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <h4 className="font-bold text-slate-800 text-sm">Notificaciones</h4>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">3 NUEVAS</span>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div key={notif.id} className="p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer flex gap-3">
                        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", notif.color)}>
                          <notif.icon className="w-5 h-5" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-slate-800 leading-none">{notif.title}</p>
                          <p className="text-[11px] text-slate-500 leading-tight">{notif.desc}</p>
                          <div className="flex items-center gap-1 text-[9px] text-slate-400 font-bold uppercase tracking-widest pt-1">
                            <Clock className="w-3 h-3" />
                            {notif.time}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-emerald-600 hover:bg-emerald-50/50 transition-all">
                    Marcar todas como leídas
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <button 
          onClick={handleGenerateReport}
          disabled={isGeneratingReport}
          className={cn(
            "relative px-4 py-1.5 rounded-md text-sm font-medium transition-all shadow-sm flex items-center gap-2",
            isGeneratingReport ? "bg-slate-100 text-slate-400 cursor-not-allowed" : 
            reportSuccess ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
            "bg-emerald-600 hover:bg-emerald-700 text-white"
          )}
        >
          {isGeneratingReport ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Procesando...
            </>
          ) : reportSuccess ? (
            <>
              <Check className="w-4 h-4" />
              Reporte Listo
            </>
          ) : (
            'Generar Reporte'
          )}
        </button>
      </div>
    </header>
  );
}
