import React from 'react';
import { Landmark, Download, ShieldCheck, Activity } from 'lucide-react';
import type { YearFinancialData } from '../../engine/gsFinancialData';

interface NavbarProps {
  data: YearFinancialData[];
  onExport: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ data, onExport }) => {
  // Check if balance check holds true for all projected years
  const isBalanced = data.every(y => Math.abs(y.bsCheckRow) < 0.05);
  const currentNetRev = data[data.length - 1]?.totalRevenue || 0;

  return (
    <header className="border-b border-slate-800 bg-[#070b13]/90 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
      {/* Brand Logo & Name */}
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-br from-[#d4af37] to-[#8c6b16] p-2.5 rounded-lg border border-[#d4af37]/40 shadow-lg shadow-[#d4af37]/10">
          <Landmark className="h-6 w-6 text-[#080c14]" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-extrabold text-xl tracking-wider text-slate-100 uppercase">
              Goldman Sachs
            </h1>
            <span className="text-[10px] font-semibold tracking-widest text-[#d4af37] border border-[#d4af37]/35 rounded px-1.5 py-0.5 bg-[#d4af37]/10">
              NEXUS
            </span>
          </div>
          <p className="text-xs text-slate-400 font-medium">3-Statement Integrated Financial Engine</p>
        </div>
      </div>

      {/* Live Financial & Balance Checking Feeds */}
      <div className="flex flex-wrap items-center gap-4 text-xs">
        {/* Real-time Ticker Metrics */}
        <div className="glass-panel border-slate-800 rounded-lg px-4 py-2 flex items-center gap-3.5">
          <div className="flex items-center gap-1.5 text-slate-400">
            <Activity className="h-3.5 w-3.5 text-[#d4af37] animate-pulse" />
            <span>FY29 Proj Rev:</span>
          </div>
          <span className="font-bold text-slate-200 font-mono">
            ${Math.round(currentNetRev).toLocaleString()}M
          </span>
        </div>

        {/* Balance Sheet Check Badge */}
        <div className={`flex items-center gap-2 rounded-lg px-4 py-2 border transition-all duration-300 ${
          isBalanced 
            ? 'bg-emerald-950/30 border-emerald-500/35 text-emerald-400 pulse-balanced' 
            : 'bg-rose-950/30 border-rose-500/35 text-rose-400'
        }`}>
          <ShieldCheck className="h-4 w-4" />
          <span className="font-semibold tracking-wider uppercase text-[10px]">
            {isBalanced ? 'BALANCE STATUS: $0.00 EQUILIBRIUM' : 'ERROR: BS UNBALANCED'}
          </span>
        </div>

        {/* Excel Export Button */}
        <button
          onClick={onExport}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#d4af37] to-[#bca030] hover:from-[#e5c158] hover:to-[#d4af37] text-[#080c14] font-bold rounded-lg shadow-lg hover:shadow-gold-glow transition-all duration-200"
        >
          <Download className="h-4 w-4" />
          <span>Export Excel</span>
        </button>
      </div>
    </header>
  );
};
