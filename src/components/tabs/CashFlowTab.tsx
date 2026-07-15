import React from 'react';
import type { YearFinancialData } from '../../engine/gsFinancialData';

interface CashFlowTabProps {
  data: YearFinancialData[];
}

export const CashFlowTab: React.FC<CashFlowTabProps> = ({ data }) => {
  const years = data.map(d => d.year);
  const formatVal = (v: number) => `$${Math.round(v).toLocaleString()}M`;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-100">Cash Flow Statement</h2>
        <p className="text-xs text-slate-400 mt-1">
          Reconciles Net Income to Cash ending balances through Operating, Investing, and Financing flows.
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
              {/* OPERATING */}
              <tr className="bg-slate-900/20 font-bold">
                <td className="p-3.5 text-slate-200 font-sans" colSpan={years.length + 1}>Operating Activities</td>
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-400 font-sans pl-6">Net Income</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.cfNetIncome)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30 text-emerald-400">
                <td className="p-3.5 font-sans pl-6">Add: Depreciation</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center">
                    +{formatVal(d.cfDepreciation)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-400 font-sans pl-6">Working Capital Changes</td>
                {data.map(d => (
                  <td key={d.year} className={`p-3.5 text-center ${d.cfWorkingCapitalChange >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {d.cfWorkingCapitalChange >= 0 ? '+' : ''}{formatVal(d.cfWorkingCapitalChange)}
                  </td>
                ))}
              </tr>
              <tr className="bg-slate-900/10 font-semibold border-b border-slate-800/40">
                <td className="p-3.5 text-slate-300 font-sans pl-6">Net Cash from Operating Activities</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    {formatVal(d.cfOperating)}
                  </td>
                ))}
              </tr>

              {/* INVESTING */}
              <tr className="bg-slate-900/20 font-bold">
                <td className="p-3.5 text-slate-200 font-sans" colSpan={years.length + 1}>Investing Activities</td>
              </tr>
              <tr className="hover:bg-slate-900/30 text-rose-400">
                <td className="p-3.5 font-sans pl-6">Capital Expenditures (CapEx)</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center">
                    ({formatVal(Math.abs(d.cfCapex))})
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30 text-rose-400">
                <td className="p-3.5 font-sans pl-6">Other Investing Activities</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center">
                    ({formatVal(Math.abs(d.cfOtherInvesting))})
                  </td>
                ))}
              </tr>
              <tr className="bg-slate-900/10 font-semibold border-b border-slate-800/40">
                <td className="p-3.5 text-slate-300 font-sans pl-6">Net Cash from Investing Activities</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-300">
                    ({formatVal(Math.abs(d.cfInvesting))})
                  </td>
                ))}
              </tr>

              {/* FINANCING */}
              <tr className="bg-slate-900/20 font-bold">
                <td className="p-3.5 text-slate-200 font-sans" colSpan={years.length + 1}>Financing Activities</td>
              </tr>
              <tr className="hover:bg-slate-900/30 text-rose-400">
                <td className="p-3.5 font-sans pl-6">Repayments of Long-Term Debt</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center">
                    ({formatVal(Math.abs(d.cfDebtRepayments))})
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30 text-emerald-400">
                <td className="p-3.5 font-sans pl-6">Issuance of Long-Term Debt</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center">
                    +{formatVal(d.cfNewDebtIssued)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-400 font-sans pl-6">Net Revolver Movements</td>
                {data.map(d => (
                  <td key={d.year} className={`p-3.5 text-center ${d.cfRevolverMovements >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {d.cfRevolverMovements >= 0 ? '+' : ''}{formatVal(d.cfRevolverMovements)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30 text-rose-400">
                <td className="p-3.5 font-sans pl-6">Dividends Paid</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center">
                    ({formatVal(Math.abs(d.cfDividendsPaid))})
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30 text-rose-400">
                <td className="p-3.5 font-sans pl-6">Share Buybacks</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center">
                    ({formatVal(Math.abs(d.cfShareBuybacks))})
                  </td>
                ))}
              </tr>
              <tr className="bg-slate-900/10 font-semibold border-b border-slate-800/40">
                <td className="p-3.5 text-slate-300 font-sans pl-6">Net Cash from Financing Activities</td>
                {data.map(d => (
                  <td key={d.year} className={`p-3.5 text-center ${d.cfFinancing >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {d.cfFinancing >= 0 ? '+' : ''}{formatVal(d.cfFinancing)}
                  </td>
                ))}
              </tr>

              {/* CASH BALANCE SUMMARY */}
              <tr className="bg-slate-950/20 font-semibold">
                <td className="p-3.5 text-slate-300 font-sans">Net Annual Change in Cash</td>
                {data.map(d => (
                  <td key={d.year} className={`p-3.5 text-center ${d.netChangeInCash >= 0 ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}`}>
                    {d.netChangeInCash >= 0 ? '+' : ''}{formatVal(d.netChangeInCash)}
                  </td>
                ))}
              </tr>
              <tr className="hover:bg-slate-900/30">
                <td className="p-3.5 text-slate-400 font-sans pl-6">Beginning Cash Balance</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-slate-400">
                    {formatVal(d.beginningCash)}
                  </td>
                ))}
              </tr>
              <tr className="bg-[#d4af37]/10 font-extrabold border-y border-[#d4af37]/45 text-sm">
                <td className="p-3.5 text-[#d4af37] font-sans">Ending Cash Balance</td>
                {data.map(d => (
                  <td key={d.year} className="p-3.5 text-center text-[#d4af37]">
                    {formatVal(d.endingCash)}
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
