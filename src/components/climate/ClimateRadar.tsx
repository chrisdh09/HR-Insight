import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer,
  Tooltip
} from 'recharts';

interface ClimateRadarProps {
  climateMetrics: any[];
}

export default function ClimateRadar({ climateMetrics }: ClimateRadarProps) {
  return (
    <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm h-[420px] flex flex-col">
      <div className="flex items-center justify-between mb-8">
         <div>
            <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <div className="w-1 h-4 bg-emerald-500 rounded-full"></div>
              Análisis por Dimensión (Radar)
            </h4>
            <p className="text-[10px] text-slate-400 mt-1">Estructura del clima organizacional detectada.</p>
         </div>
      </div>
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={climateMetrics}>
            <PolarGrid stroke="#f1f5f9" />
            <PolarAngleAxis dataKey="category" tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} />
            <Radar
              name="Plan Actual"
              dataKey="value"
              stroke="#10b981"
              fill="#10b981"
              fillOpacity={0.15}
              strokeWidth={4}
            />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
