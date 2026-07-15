import React from 'react';
import type { YearFinancialData } from '../../engine/gsFinancialData';

interface IncomeStatementTabProps {
  data: YearFinancialData[];
}

export const IncomeStatementTab: React.FC<IncomeStatementTabProps> = ({ data }) => {
  const years = data.map(d => d.year);
  const formatVal = (v: number) => `$${Math.round(v).toLocaleString()}M`;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-100">Income Statement (P&L)</h2>
        <p className="text-xs text-slate-400 mt-1">
          Projections of Net Revenues, Provisions for Credit Losses, Employee Compensation, and Net Earnings.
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
              <tr className="bg-slate-900/10 font-semibold">
                <td className="p-3.5 text-slate-300 font-sans">Total Net Revenues</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.totalRevenue)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-400 font-sans pl-6">Provision for Credit Losses</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-rose-400">
                    ({formatVal(d.provisionForCreditLosses)})
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-400 font-sans pl-6">Compensation & Benefits</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    ({formatVal(d.compExpense)})
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-400 font-sans pl-6">Non-Compensation Expenses</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    ({formatVal(d.nonCompExpense)})
                  </td>
                ))}
              </tr>
              <tr className="bg-slate-900/20 font-bold border-t border-slate-800">
                <td className="p-3.5 text-slate-200 font-sans">Total Operating Expenses</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-200">
                    {formatVal(d.totalOperatingExpenses)}
                  </td>
                ))}
              </tr>
              <tr className="bg-slate-900/40 font-bold border-y border-slate-800">
                <td className="p-3.5 text-slate-100 font-sans">Operating Income</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-100">
                    {formatVal(d.operatingIncome)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-400 font-sans pl-6">Interest Expense (Debt/Revolver)</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-rose-400">
                    {d.interestExpense > 0 ? `(${formatVal(d.interestExpense)})` : '$0M'}
                  </td>
                ))}
              </tr>
              <tr className="bg-slate-900/25 font-bold">
                <td className="p-3.5 text-slate-200 font-sans">Pre-Tax Earnings (EBT)</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-200">
                    {formatVal(d.preTaxEarnings)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-400 font-sans pl-6">Provision for Taxes</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    ({formatVal(d.taxExpense)})
                  </td>
                ))}
              </tr>
              <tr className="bg-[#d4af37]/10 font-extrabold text-sm border-y-2 border-[#d4af37]/40">
                <td className="p-3.5 text-[#d4af37] font-sans">Net Income</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-[#d4af37]">
                    {formatVal(d.netIncome)}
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
