import { TrendingUp, TrendingDown, Smile, UserMinus, Users } from 'lucide-react';

const iconMap: Record<string, any> = {
  'Clima Org.': Smile,
  'Rotación': UserMinus,
  'Ausencias': Users,
  'eNPS Score': TrendingUp,
};

const defaultCards = [
  { label: 'Clima Org.', value: '8.8', trend: 4, status: 'positive' },
  { label: 'Rotación', value: '4.2%', trend: -1, status: 'positive' },
  { label: 'Ausencias', value: '12', trend: 8, status: 'warning' },
  { label: 'eNPS Score', value: '42', trend: 12, status: 'positive' },
];

const statusStyles: Record<string, string> = {
  positive: 'bg-emerald-50 border-emerald-100 text-emerald-600',
  warning: 'bg-amber-50 border-amber-100 text-amber-600',
  critical: 'bg-rose-50 border-rose-100 text-rose-600',
};

interface DashboardKPIContainerProps {
  dashboardKPIs: { label: string; value: string | number; trend: number; status: 'positive' | 'warning' | 'critical' }[];
}

export default function DashboardKPIContainer({ dashboardKPIs }: DashboardKPIContainerProps) {
  const cards = dashboardKPIs.length ? dashboardKPIs : defaultCards;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => {
        const Icon = iconMap[card.label] || TrendingUp;
        const trendLabel = card.trend >= 0 ? `+${card.trend}%` : `${card.trend}%`;

        return (
          <div key={card.label} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group h-36 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">{card.label}</p>
              <div className={`p-1.5 rounded-lg group-hover:opacity-90 ${statusStyles[card.status]}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold text-slate-800 tracking-tighter">{card.value}</span>
              <span className="text-xs font-bold mb-1.5 flex items-center bg-slate-50 px-1.5 py-0.5 rounded text-slate-600">{trendLabel}</span>
            </div>
            <div className="text-[10px] text-slate-400 font-medium">Resumen del indicador</div>
          </div>
        );
      })}
    </div>
  );
}
