import { Plus } from 'lucide-react';

interface ClimateHeaderProps {
  onNewSurvey: () => void;
}

export default function ClimateHeader({ onNewSurvey }: ClimateHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Fricción Operativa</h1>
        <p className="text-slate-500 text-sm">Identifica procesos lentos, falta de claridad y sobrecarga por área.</p>
      </div>
      <button 
        onClick={onNewSurvey}
        className="flex items-center gap-2 px-6 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-95" id="create-survey">
        <Plus className="w-4 h-4" />
        Medir Fricción
      </button>
    </div>
  );
}
