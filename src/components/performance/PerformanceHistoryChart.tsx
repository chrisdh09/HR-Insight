import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
} from 'recharts';

interface PerformanceHistoryChartProps {
  historyData: any[];
}

export default function PerformanceHistoryChart({ historyData }: PerformanceHistoryChartProps) {
  return (
    <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[400px]">
      <div className="flex items-center justify-between mb-10">
         <div>
            <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2 tracking-tight">
                <div className="w-1 h-4 bg-indigo-500 rounded-full"></div>
                Evolución del Rendimiento x Área
            </h4>
            <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-bold">Análisis Trimestral Agregado</p>
         </div>
      </div>
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={historyData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b', fontWeight: 600 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }}  />
            <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }} />
            <Line type="monotone" dataKey="global" stroke="#10b981" strokeWidth={4} dot={{ r: 6, fill: '#10b981', strokeWidth: 3, stroke: '#fff' }} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="design" stroke="#6366f1" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            <Line type="monotone" dataKey="tech" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
