import React from 'react';
import type { YearFinancialData } from '../../engine/gsFinancialData';

interface WorkingCapitalTabProps {
  data: YearFinancialData[];
}

export const WorkingCapitalTab: React.FC<WorkingCapitalTabProps> = ({ data }) => {
  const years = data.map(d => d.year);
  const formatVal = (v: number) => `$${Math.round(v).toLocaleString()}M`;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-100">Working Capital Schedule</h2>
        <p className="text-xs text-slate-400 mt-1">
          Detailed metrics tracking operational assets and liabilities, deposits, and their net cash flow impact.
        </p>
      </div>

      <div className="glass-panel rounded-xl overflow-hidden border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-800">
                <th className="p-3.5 text-xs font-bold text-slate-400 uppercase tracking-wider min-w-[240px]">Line Item</th>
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
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans">Trading Assets</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.tradingAssets)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans">Loans & Receivables</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.loansAndReceivables)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans">Customer Deposits</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.deposits)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans">Trading Liabilities</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.tradingLiabilities)}
                  </td>
                ))}
              </tr>
              <tr className="bg-slate-900/30 font-bold border-t border-slate-800">
                <td className="p-3.5 text-[#d4af37] font-sans">Net Cash Impact of Working Capital Changes</td>
                {data.map(d => (
                  <td key={d.year} className={`p-3.5 text-center font-bold ${d.workingCapitalChange >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {d.workingCapitalChange >= 0 ? '+' : ''}{formatVal(d.workingCapitalChange)}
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
