import { useState } from 'react';
import { Database, RefreshCw, Check, AlertCircle, ExternalLink } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function SheetSyncControl() {
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState<string>('Nunca');
  const [connected, setConnected] = useState(false);

  const handleSync = () => {
    setSyncing(true);
    // Simulate API call
    setTimeout(() => {
      setSyncing(false);
      setLastSync(new Date().toLocaleTimeString());
      setConnected(true);
    }, 2000);
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className={cn(
          "p-3 rounded-xl transition-colors",
          connected ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-400"
        )}>
          <Database className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-slate-800">Sincronización con Google Sheets</h4>
          <p className="text-[10px] text-slate-500 font-medium">Última actualización: <span className="text-slate-800 font-bold">{lastSync}</span></p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {connected && (
          <button 
            onClick={() => alert("Abriendo Google Sheet en una nueva pestaña...")}
            className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase hover:text-indigo-600 transition-colors"
          >
            Abrir Hoja
            <ExternalLink className="w-3 h-3" />
          </button>
        )}
        <button 
          onClick={handleSync}
          disabled={syncing}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all",
            connected 
              ? "bg-slate-900 text-white hover:bg-slate-800" 
              : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-200"
          )}
        >
          {syncing ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          ) : connected ? (
            <RefreshCw className="w-3.5 h-3.5" />
          ) : (
            <RefreshCw className="w-3.5 h-3.5" />
          )}
          {syncing ? 'Sincronizando...' : connected ? 'Refrescar Datos' : 'Conectar Datos'}
        </button>
      </div>
    </div>
  );
}
