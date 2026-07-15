import { useState, useMemo } from 'react';
import { GS_DEFAULT_ASSUMPTIONS } from './engine/gsFinancialData';
import { calculateFinancialModel } from './engine/modelCalculator';
import { exportModelToExcel } from './engine/excelExporter';
import { Navbar } from './components/layout/Navbar';
import { FinancialNexus3D } from './components/3d/FinancialNexus3D';
import { DepreciationSimulator3D } from './components/3d/DepreciationSimulator3D';

// Tab Components
import { AssumptionsTab } from './components/tabs/AssumptionsTab';
import { RevenueBuildTab } from './components/tabs/RevenueBuildTab';
import { IncomeStatementTab } from './components/tabs/IncomeStatementTab';
import { PPEAndDepreciationTab } from './components/tabs/PPEAndDepreciationTab';
import { WorkingCapitalTab } from './components/tabs/WorkingCapitalTab';
import { DebtAndRevolverTab } from './components/tabs/DebtAndRevolverTab';
import { CashFlowTab } from './components/tabs/CashFlowTab';
import { BalanceSheetTab } from './components/tabs/BalanceSheetTab';
import { SummaryAndRatiosTab } from './components/tabs/SummaryAndRatiosTab';
import { InterviewPrepTab } from './components/tabs/InterviewPrepTab';
import { DocumentationTab } from './components/tabs/DocumentationTab';

function App() {
  const [assumptions, setAssumptions] = useState(GS_DEFAULT_ASSUMPTIONS);
  const [activeTab, setActiveTab] = useState<string>('summary');
  const [selectedYear, setSelectedYear] = useState<number>(2029);

  // Recalculate model dynamically whenever assumptions change
  const modelData = useMemo(() => {
    return calculateFinancialModel(assumptions);
  }, [assumptions]);

  const handleExport = () => {
    exportModelToExcel(modelData, assumptions);
  };

  const tabs = [
    { id: 'summary', name: 'Executive Dashboard' },
    { id: 'assumptions', name: 'Drivers & Assumptions' },
    { id: 'revenue', name: 'Revenue Build' },
    { id: 'income', name: 'Income Statement' },
    { id: 'ppe', name: 'PP&E Schedule' },
    { id: 'wc', name: 'Working Capital' },
    { id: 'debt', name: 'Debt & Revolver' },
    { id: 'cashflow', name: 'Cash Flow Statement' },
    { id: 'balance', name: 'Balance Sheet' },
    { id: 'prep', name: 'IBD Interview Prep' },
    { id: 'docs', name: 'Documentation (.txt Page)' }
  ];

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 flex flex-col">
      {/* Institutional Top Navbar */}
      <Navbar data={modelData} onExport={handleExport} activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-6 py-6 space-y-6">
        
        {/* Split Screen 3D Graphics Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <FinancialNexus3D data={modelData} selectedYear={selectedYear} />
          <DepreciationSimulator3D />
        </div>

        {/* Global Year Focus Selector for 3D View */}
        <div className="glass-panel border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">3D Nexus Focus Year</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">Select a year to project segment heights and equilibrium metrics in the 3D Nexus.</p>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <span className="text-xs text-slate-500 font-bold font-mono">2020</span>
            <input
              type="range"
              min="2020"
              max="2029"
              step="1"
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="flex-grow md:w-64 accent-[#d4af37] h-1.5 bg-slate-800 rounded-lg cursor-pointer"
            />
            <span className="font-mono text-sm font-bold text-[#d4af37] bg-[#d4af37]/10 border border-[#d4af37]/25 px-2.5 py-0.5 rounded">
              {selectedYear}
            </span>
          </div>
        </div>

        {/* Modular Spreadsheet Studio Tabs Navigation */}
        <div className="space-y-4">
          <div className="border-b border-slate-800 overflow-x-auto flex gap-1 scrollbar-none pb-px">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-3 text-xs font-bold whitespace-nowrap tracking-wide border-b-2 transition-all duration-150 cursor-pointer ${
                    isActive 
                      ? 'border-[#d4af37] text-[#d4af37] bg-[#d4af37]/5 font-extrabold' 
                      : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-800'
                  }`}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>

          {/* Render Active Tab Screen */}
          <div className="min-h-[400px] transition-all duration-300">
            {activeTab === 'summary' && <SummaryAndRatiosTab data={modelData} />}
            {activeTab === 'assumptions' && <AssumptionsTab assumptions={assumptions} setAssumptions={setAssumptions} />}
            {activeTab === 'revenue' && <RevenueBuildTab data={modelData} />}
            {activeTab === 'income' && <IncomeStatementTab data={modelData} />}
            {activeTab === 'ppe' && <PPEAndDepreciationTab data={modelData} />}
            {activeTab === 'wc' && <WorkingCapitalTab data={modelData} />}
            {activeTab === 'debt' && <DebtAndRevolverTab data={modelData} />}
            {activeTab === 'cashflow' && <CashFlowTab data={modelData} />}
            {activeTab === 'balance' && <BalanceSheetTab data={modelData} />}
            {activeTab === 'prep' && <InterviewPrepTab />}
            {activeTab === 'docs' && <DocumentationTab />}
          </div>
        </div>

      </main>

      {/* Institutional Footer */}
      <footer className="border-t border-slate-800 bg-[#070b13] py-4 text-center text-[10px] text-slate-500 font-semibold uppercase tracking-widest mt-8">
        Goldman Sachs Group, Inc. — Internal Investment Banking Platform Core Model v1.2
      </footer>
    </div>
  );
}

export default App;
