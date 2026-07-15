import React from 'react';
import type { YearFinancialData } from '../../engine/gsFinancialData';

interface BalanceSheetTabProps {
  data: YearFinancialData[];
}

export const BalanceSheetTab: React.FC<BalanceSheetTabProps> = ({ data }) => {
  const years = data.map(d => d.year);
  const formatVal = (v: number) => `$${Math.round(v).toLocaleString()}M`;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-100">Balance Sheet</h2>
        <p className="text-xs text-slate-400 mt-1">
          Double-entry bookkeeping check: total assets must balance with the sum of total liabilities and equity in every period.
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
              {/* ASSETS */}
              <tr className="bg-slate-900/20 font-bold">
                <td className="p-3.5 text-slate-200 font-sans" colSpan={years.length + 1}>Assets</td>
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans pl-6">Cash & Cash Equivalents</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.bsCash)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans pl-6">Trading Assets & Fair Value Instruments</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.bsTradingAssets)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans pl-6">Loans & Client Receivables</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.bsLoansReceivables)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans pl-6">Property, Plant & Equipment (Net)</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.bsPPE)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans pl-6">Goodwill & Other Assets</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.bsOtherAssets)}
                  </td>
                ))}
              </tr>
              <tr className="bg-slate-900/30 font-bold border-y border-slate-800 text-sm text-slate-200">
                <td className="p-3.5 font-sans pl-6">Total Assets</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center">
                    {formatVal(d.bsTotalAssets)}
                  </td>
                ))}
              </tr>

              {/* LIABILITIES */}
              <tr className="bg-slate-900/20 font-bold">
                <td className="p-3.5 text-slate-200 font-sans" colSpan={years.length + 1}>Liabilities</td>
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans pl-6">Customer Deposits</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.bsDeposits)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans pl-6">Trading Liabilities & Collateral Payables</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.bsTradingLiabilities)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans pl-6">Long-Term Borrowings (Debt)</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.bsLongTermDebt)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans pl-6">Revolver Balance</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.bsRevolver)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans pl-6">Other Liabilities (Operating Plug)</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.bsOtherLiabilities)}
                  </td>
                ))}
              </tr>
              <tr className="bg-slate-900/30 font-bold border-y border-slate-800 text-sm text-slate-200">
                <td className="p-3.5 font-sans pl-6">Total Liabilities</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center">
                    {formatVal(d.bsTotalLiabilities)}
                  </td>
                ))}
              </tr>

              {/* EQUITY */}
              <tr className="bg-slate-900/20 font-bold">
                <td className="p-3.5 text-slate-200 font-sans" colSpan={years.length + 1}>Shareholders' Equity</td>
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans pl-6">Common Stock & APIC</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.bsCommonStock)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans pl-6">Retained Earnings</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.bsRetainedEarnings)}
                  </td>
                ))}
              </tr>
              <tr className="bg-slate-900/30 font-bold border-y border-slate-800 text-sm text-slate-200">
                <td className="p-3.5 font-sans pl-6">Total Shareholders' Equity</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center">
                    {formatVal(d.bsTotalEquity)}
                  </td>
                ))}
              </tr>

              {/* SANITY CHECK ROW */}
              <tr className="bg-emerald-950/20 font-extrabold text-xs border-y-2 border-emerald-500/40 text-emerald-400">
                <td className="p-3.5 font-sans uppercase tracking-wider">Balance Sheet Check (Assets - Liab - Equity)</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center font-bold">
                    {d.bsCheckRow === 0 ? 'BALANCED ($0.00)' : `$${d.bsCheckRow.toFixed(2)}M`}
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
