import React from 'react';
import type { YearFinancialData } from '../../engine/gsFinancialData';

interface DebtAndRevolverTabProps {
  data: YearFinancialData[];
}

export const DebtAndRevolverTab: React.FC<DebtAndRevolverTabProps> = ({ data }) => {
  const years = data.map(d => d.year);
  const formatVal = (v: number) => `$${Math.round(v).toLocaleString()}M`;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-100">Debt & Revolver Schedule</h2>
        <p className="text-xs text-slate-400 mt-1">
          Circularity solver is active. Long-term debt issuance is automatically modeled and the Revolver facility acts as a dynamic liquidity plug.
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
              {/* Long Term Debt */}
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-300 font-sans">Beginning Long-Term Debt</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.beginningLongTermDebt)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30 text-rose-400">
                <td className="p-3.5 font-sans pl-6">Less: Mandatory Repayments</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center">
                    ({formatVal(d.mandatoryDebtRepayment)})
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30 text-emerald-400">
                <td className="p-3.5 font-sans pl-6">Plus: New Debt Issued</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center">
                    +{formatVal(d.newDebtIssued)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30 font-semibold border-b border-slate-800/40">
                <td className="p-3.5 text-slate-300 font-sans">Ending Long-Term Debt</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.endingLongTermDebt)}
                  </td>
                ))}
              </tr>

              {/* Revolver plug */}
              <tr className="hover:bg-slate-900/30 bg-slate-900/10">
                <td className="p-3.5 text-slate-300 font-sans font-bold">Beginning Revolver Balance</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.beginningRevolver)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 font-sans pl-6 text-slate-400">Revolver Draw / (Paydown) Plug</td>
                {data.map(d => (
                  <td key={d.year} className={`p-3.5 text-center ${d.revolverDrawOrPaydown >= 0 ? 'text-emerald-400 font-semibold' : 'text-slate-400'}`}>
                    {d.revolverDrawOrPaydown >= 0 ? '+' : ''}{formatVal(d.revolverDrawOrPaydown)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30 font-semibold border-b border-slate-800/40">
                <td className="p-3.5 text-slate-300 font-sans">Ending Revolver Balance</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300 font-mono">
                    {formatVal(d.endingRevolver)}
                  </td>
                ))}
              </tr>

              {/* Total Summary */}
              <tr className="bg-slate-950/45 font-bold">
                <td className="p-3.5 text-[#d4af37] font-sans">Total Ending Debt Balance</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-[#d4af37]">
                    {formatVal(d.totalEndingDebt)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-400 font-sans">Calculated Interest Expense</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-rose-400 font-semibold">
                    {d.interestExpense > 0 ? `(${formatVal(d.interestExpense)})` : '$0M'}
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
