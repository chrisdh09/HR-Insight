import React from 'react';
import { 
  Users, 
  Smile, 
  LineChart, 
  Calendar, 
  UserPlus, 
  BrainCircuit,
  LayoutDashboard,
  Settings,
  HelpCircle
} from 'lucide-react';
import { View } from '../../types';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const navItems: { view: View; label: string; icon: React.ElementType }[] = [
  { view: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { view: 'employees', label: 'Empleados', icon: Users },
  { view: 'climate', label: 'Clima Org.', icon: Smile },
  { view: 'performance', label: 'Desempeño', icon: LineChart },
  { view: 'absences', label: 'Ausencias', icon: Calendar },
  { view: 'recruitment', label: 'Reclutamiento', icon: UserPlus },
  { view: 'insights', label: 'Insights (IA)', icon: BrainCircuit },
];

export default function Sidebar({ currentView, onViewChange }: SidebarProps) {
  return (
    <aside className="w-60 h-screen bg-white border-r border-slate-200 flex flex-col fixed left-0 top-0 z-20 shrink-0">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-800">HR-DataOS</span>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = currentView === item.view;
            return (
              <button
                key={item.view}
                onClick={() => onViewChange(item.view)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors group",
                  isActive 
                    ? "bg-slate-50 text-emerald-600" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                )}
                id={`nav-${item.view}`}
              >
                <item.icon className={cn(
                  "w-4 h-4",
                  isActive ? "text-emerald-600" : "text-slate-400 group-hover:text-slate-600"
                )} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center text-slate-500 overflow-hidden">
            <span className="text-[10px] font-bold">CM</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-slate-800 leading-tight">Carlos Mendoza</span>
            <span className="text-[10px] text-slate-400">HR Director</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
