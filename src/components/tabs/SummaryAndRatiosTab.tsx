import React from 'react';
import type { YearFinancialData } from '../../engine/gsFinancialData';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { BarChart, Bar } from 'recharts';
import { FileText, Award, BarChart3, TrendingUp, Percent } from 'lucide-react';

interface SummaryAndRatiosTabProps {
  data: YearFinancialData[];
}

export const SummaryAndRatiosTab: React.FC<SummaryAndRatiosTabProps> = ({ data }) => {
  const chartData = data.map(d => ({
    year: d.year.toString(),
    Revenue: Math.round(d.totalRevenue),
    NetIncome: Math.round(d.netIncome),
    ROE: parseFloat(d.roe.toFixed(1)),
    ROTE: parseFloat(d.rote.toFixed(1)),
    Tier1: parseFloat(d.tier1CapitalRatio.toFixed(1))
  }));

  const activeData = data[data.length - 1]; // latest projected year (2029)
  const formatVal = (v: number) => `$${Math.round(v).toLocaleString()}M`;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-100">Executive Summary & Ratios Dashboard</h2>
        <p className="text-xs text-slate-400 mt-1">
          High-level operational performance metrics, capital adequacy ratios, and historical vs. projected trends.
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel rounded-xl p-4 border-slate-800 flex items-center gap-3">
          <div className="bg-[#d4af37]/10 p-2.5 rounded-lg border border-[#d4af37]/25 text-[#d4af37]">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Projected Revenue (2029)</span>
            <span className="text-lg font-bold text-white font-mono">{formatVal(activeData?.totalRevenue)}</span>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-4 border-slate-800 flex items-center gap-3">
          <div className="bg-emerald-950/40 p-2.5 rounded-lg border border-emerald-800/30 text-emerald-400">
            <Percent className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Estimated ROE (2029)</span>
            <span className="text-lg font-bold text-emerald-400 font-mono">{activeData?.roe.toFixed(1)}%</span>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-4 border-slate-800 flex items-center gap-3">
          <div className="bg-blue-950/40 p-2.5 rounded-lg border border-blue-800/30 text-blue-400">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Tier 1 Capital Ratio</span>
            <span className="text-lg font-bold text-blue-400 font-mono">{activeData?.tier1CapitalRatio.toFixed(1)}%</span>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-4 border-slate-800 flex items-center gap-3">
          <div className="bg-purple-950/40 p-2.5 rounded-lg border border-purple-800/30 text-purple-400">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Tangible Book Value (BVPS)</span>
            <span className="text-lg font-bold text-purple-400 font-mono">${activeData?.bookValuePerShare.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Visual Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue vs Net Income */}
        <div className="glass-panel rounded-xl p-5 border-slate-800 h-[320px] flex flex-col justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">Revenues vs. Net Income Growth</span>
          <div className="flex-grow w-full h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d4af37" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#d4af37" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorNI" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="year" stroke="#64748b" style={{ fontSize: 10 }} />
                <YAxis stroke="#64748b" style={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Area type="monotone" dataKey="Revenue" stroke="#d4af37" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} name="Total Net Revenue" />
                <Area type="monotone" dataKey="NetIncome" stroke="#10b981" fillOpacity={1} fill="url(#colorNI)" strokeWidth={2} name="Net Income" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ROE & ROTE Trends */}
        <div className="glass-panel rounded-xl p-5 border-slate-800 h-[320px] flex flex-col justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">Return on Equity & Tangible Equity (%)</span>
          <div className="flex-grow w-full h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="year" stroke="#64748b" style={{ fontSize: 10 }} />
                <YAxis stroke="#64748b" style={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey="ROE" fill="#d4af37" radius={[4, 4, 0, 0]} name="ROE (%)" />
                <Bar dataKey="ROTE" fill="#3b82f6" radius={[4, 4, 0, 0]} name="ROTE (%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Generated Investment Banking Memo */}
      <div className="glass-panel rounded-xl p-5 border-slate-800">
        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2 mb-3 border-b border-slate-800 pb-2">
          <FileText className="h-4.5 w-4.5 text-[#d4af37]" />
          Executive Memo: Financial Outlook & Assumptions Summary
        </h3>
        <div className="text-slate-300 text-xs leading-relaxed space-y-3 font-sans">
          <p>
            <strong>TO:</strong> Investment Banking Division Committee (IBD) / Portfolio Managers <br />
            <strong>FROM:</strong> Lead Financial Analyst <br />
            <strong>DATE:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })} <br />
            <strong>SUBJECT:</strong> 10-Year Projections & Operating Sensitivity Analysis for The Goldman Sachs Group, Inc.
          </p>
          <hr className="border-slate-800/80 my-3" />
          <p>
            This model presents the consolidated 5-year historical and 5-year forecast performance for Goldman Sachs Group, Inc. (2020–2029).
            Our forecast projections assume stable economic normalization post-2024, characterized by healthy equity capital markets underwriting and robust global wealth advisory inflows.
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Operational Revenue Drive:</strong> Total net revenues are projected to grow to <strong>{formatVal(activeData?.totalRevenue)}</strong> by FY2029, representing a <strong>{(activeData?.revenueGrowthPct * 100).toFixed(1)}% YoY growth</strong> target, driven primarily by asset management fees scaling at 7-8% annually.
            </li>
            <li>
              <strong>Operating Efficiency:</strong> The efficiency ratio consolidates at <strong>{activeData?.efficiencyRatio.toFixed(1)}%</strong>, in line with corporate long-term guidance of sub-65% comp/non-comp overheads.
            </li>
            <li>
              <strong>Capital Adequacy & Leverage:</strong> Tier 1 Capital levels are held at a healthy <strong>{activeData?.tier1CapitalRatio.toFixed(1)}%</strong>, safely above Basel III minimum targets, supporting strong return metrics with ROE consolidating at <strong>{activeData?.roe.toFixed(1)}%</strong>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
