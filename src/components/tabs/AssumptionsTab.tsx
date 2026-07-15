import React from 'react';
import type { ModelAssumptions } from '../../engine/gsFinancialData';
import { Sliders, TrendingUp, DollarSign, Percent } from 'lucide-react';

interface AssumptionsTabProps {
  assumptions: ModelAssumptions;
  setAssumptions: React.Dispatch<React.SetStateAction<ModelAssumptions>>;
}

export const AssumptionsTab: React.FC<AssumptionsTabProps> = ({ assumptions, setAssumptions }) => {
  const updateAssumption = (key: keyof ModelAssumptions, index: number, value: number) => {
    setAssumptions(prev => {
      const arr = prev[key];
      if (Array.isArray(arr)) {
        const copy = [...arr];
        copy[index] = value;
        return { ...prev, [key]: copy };
      }
      return prev;
    });
  };

  const updateSingleVal = (key: keyof ModelAssumptions, value: number) => {
    setAssumptions(prev => ({ ...prev, [key]: value }));
  };

  // Projected years headers
  const years = [2025, 2026, 2027, 2028, 2029];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Sliders className="h-5 w-5 text-[#d4af37]" />
            Model Assumptions & Sensitivity Drivers
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Standard Wall Street modeling convention: <span className="text-blue-400 font-bold">Blue cell inputs</span> are hardcoded assumptions. Drag sliders or edit cells to recalculate all statements instantly.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Section A: Segment Revenue Growth */}
        <div className="glass-panel rounded-xl p-5 border-slate-800">
          <h3 className="text-sm font-bold text-[#d4af37] flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
            <TrendingUp className="h-4 w-4" />
            1. Segment Revenue Growth Rates (%)
          </h3>

          <div className="space-y-4">
            {/* Global Banking */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Global Banking & Markets Growth</label>
              <div className="grid grid-cols-5 gap-2">
                {years.map((y, idx) => (
                  <div key={y} className="text-center">
                    <span className="text-[10px] text-slate-500 font-bold block mb-1">{y}</span>
                    <input
                      type="number"
                      step="0.1"
                      value={Math.round(assumptions.globalBankingGrowth[idx] * 1000) / 10}
                      onChange={(e) => updateAssumption('globalBankingGrowth', idx, Number(e.target.value) / 100)}
                      className="w-full text-center py-1 rounded cell-input-blue font-mono text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Asset & Wealth */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Asset & Wealth Management Growth</label>
              <div className="grid grid-cols-5 gap-2">
                {years.map((y, idx) => (
                  <div key={y} className="text-center">
                    <span className="text-[10px] text-slate-500 font-bold block mb-1">{y}</span>
                    <input
                      type="number"
                      step="0.1"
                      value={Math.round(assumptions.assetWealthGrowth[idx] * 1000) / 10}
                      onChange={(e) => updateAssumption('assetWealthGrowth', idx, Number(e.target.value) / 100)}
                      className="w-full text-center py-1 rounded cell-input-blue font-mono text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Platform Solutions */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Platform Solutions Growth</label>
              <div className="grid grid-cols-5 gap-2">
                {years.map((y, idx) => (
                  <div key={y} className="text-center">
                    <span className="text-[10px] text-slate-500 font-bold block mb-1">{y}</span>
                    <input
                      type="number"
                      step="0.1"
                      value={Math.round(assumptions.platformSolutionsGrowth[idx] * 1000) / 10}
                      onChange={(e) => updateAssumption('platformSolutionsGrowth', idx, Number(e.target.value) / 100)}
                      className="w-full text-center py-1 rounded cell-input-blue font-mono text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section B: Operating Efficiency & Cost Ratios */}
        <div className="glass-panel rounded-xl p-5 border-slate-800">
          <h3 className="text-sm font-bold text-[#d4af37] flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
            <Percent className="h-4 w-4" />
            2. Cost & Efficiency Ratios (% of Net Revenue)
          </h3>

          <div className="space-y-4">
            {/* Compensation Ratio */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-slate-300">Compensation & Benefits Ratio</label>
                <span className="text-[10px] text-slate-400">Baseline targets (~32%)</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {years.map((y, idx) => (
                  <div key={y}>
                    <input
                      type="number"
                      step="0.1"
                      value={Math.round(assumptions.compRatio[idx] * 1000) / 10}
                      onChange={(e) => updateAssumption('compRatio', idx, Number(e.target.value) / 100)}
                      className="w-full text-center py-1 rounded cell-input-blue font-mono text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Non-Comp Ratio */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-slate-300">Non-Compensation Expense Ratio</label>
                <span className="text-[10px] text-slate-400">Operating overhead (~30%)</span>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {years.map((y, idx) => (
                  <div key={y}>
                    <input
                      type="number"
                      step="0.1"
                      value={Math.round(assumptions.nonCompRatio[idx] * 1000) / 10}
                      onChange={(e) => updateAssumption('nonCompRatio', idx, Number(e.target.value) / 100)}
                      className="w-full text-center py-1 rounded cell-input-blue font-mono text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Credit Loss Rate */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-slate-300">Provision for Credit Losses</label>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {years.map((y, idx) => (
                  <div key={y}>
                    <input
                      type="number"
                      step="0.05"
                      value={Math.round(assumptions.creditLossRate[idx] * 1000) / 10}
                      onChange={(e) => updateAssumption('creditLossRate', idx, Number(e.target.value) / 100)}
                      className="w-full text-center py-1 rounded cell-input-blue font-mono text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section C: Debt & Capital Structure */}
        <div className="glass-panel rounded-xl p-5 border-slate-800 lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#d4af37] flex items-center gap-2 mb-2 border-b border-slate-800 pb-2 col-span-2">
              <DollarSign className="h-4 w-4" />
              3. Debt Facilities & Interest Rates
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">
                  Long-Term Debt Interest Rate: <span className="text-[#d4af37] font-bold font-mono">{(assumptions.interestRateLongTermDebt * 100).toFixed(1)}%</span>
                </label>
                <input
                  type="range"
                  min="2"
                  max="10"
                  step="0.1"
                  value={assumptions.interestRateLongTermDebt * 100}
                  onChange={(e) => updateSingleVal('interestRateLongTermDebt', Number(e.target.value) / 100)}
                  className="w-full accent-[#d4af37]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">
                  Revolver Interest Rate: <span className="text-[#d4af37] font-bold font-mono">{(assumptions.interestRateRevolver * 100).toFixed(1)}%</span>
                </label>
                <input
                  type="range"
                  min="3"
                  max="12"
                  step="0.1"
                  value={assumptions.interestRateRevolver * 100}
                  onChange={(e) => updateSingleVal('interestRateRevolver', Number(e.target.value) / 100)}
                  className="w-full accent-[#d4af37]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Revolver Minimum Cash Target ($M)</label>
                <input
                  type="number"
                  step="5000"
                  value={assumptions.revolverMinimumCashTarget}
                  onChange={(e) => updateSingleVal('revolverMinimumCashTarget', Number(e.target.value))}
                  className="w-full py-1.5 rounded cell-input-blue font-mono text-xs px-3"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#d4af37] flex items-center gap-2 mb-2 border-b border-slate-800 pb-2">
              <Percent className="h-4 w-4" />
              4. Capital Allocations & Dividends
            </h3>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Dividend Payout Ratio</label>
                <div className="grid grid-cols-5 gap-2">
                  {years.map((y, idx) => (
                    <div key={y}>
                      <input
                        type="number"
                        step="1"
                        value={Math.round(assumptions.dividendPayoutRatio[idx] * 100)}
                        onChange={(e) => updateAssumption('dividendPayoutRatio', idx, Number(e.target.value) / 100)}
                        className="w-full text-center py-1 rounded cell-input-blue font-mono text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Share Buyback Ratio</label>
                <div className="grid grid-cols-5 gap-2">
                  {years.map((y, idx) => (
                    <div key={y}>
                      <input
                        type="number"
                        step="1"
                        value={Math.round(assumptions.shareBuybackRatio[idx] * 100)}
                        onChange={(e) => updateAssumption('shareBuybackRatio', idx, Number(e.target.value) / 100)}
                        className="w-full text-center py-1 rounded cell-input-blue font-mono text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
