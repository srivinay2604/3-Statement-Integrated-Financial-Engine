import React from 'react';
import type { YearFinancialData } from '../../engine/gsFinancialData';

interface RevenueBuildTabProps {
  data: YearFinancialData[];
}

export const RevenueBuildTab: React.FC<RevenueBuildTabProps> = ({ data }) => {
  const years = data.map(d => d.year);
  
  const formatVal = (v: number) => `$${Math.round(v).toLocaleString()}M`;
  const formatPct = (v: number) => `${(v * 100).toFixed(1)}%`;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-100">Revenue Build Schedule</h2>
        <p className="text-xs text-slate-400 mt-1">
          Revenue projections split by Goldman Sachs' core institutional operational segments.
        </p>
      </div>

      <div className="glass-panel rounded-xl overflow-hidden border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-800">
                <th className="p-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider min-w-[240px]">Segment / Line Item</th>
                {years.map((year, idx) => (
                  <th key={year} className="p-3.5 text-xs font-bold text-center text-slate-400">
                    <div>{year}</div>
                    <div className="text-[10px] text-slate-500 font-medium lowercase">
                      {data[idx].isHistorical ? 'actual' : 'projected'}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-xs">
              {/* Global Banking */}
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 font-semibold text-slate-300 font-sans">Global Banking & Markets</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.revGlobalBanking)}
                  </td>
                ))}
              </tr>
              {/* Asset & Wealth */}
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 font-semibold text-slate-300 font-sans">Asset & Wealth Management</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.revAssetWealth)}
                  </td>
                ))}
              </tr>
              {/* Platform Solutions */}
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 font-semibold text-slate-300 font-sans">Platform Solutions</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.revPlatformSolutions)}
                  </td>
                ))}
              </tr>
              {/* Total Revenue (Formula) */}
              <tr className="bg-slate-900/30 font-bold border-t border-slate-800">
                <td className="p-3.5 text-slate-200 font-sans">Total Net Revenues</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-[#d4af37]">
                    {formatVal(d.totalRevenue)}
                  </td>
                ))}
              </tr>
              {/* YoY Growth Rate */}
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 font-medium text-slate-400 font-sans">YoY Growth (%)</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-emerald-400">
                    {formatPct(d.revenueGrowthPct)}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
