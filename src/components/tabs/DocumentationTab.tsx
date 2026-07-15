import React, { useState } from 'react';
import { Download, Copy, Check, Terminal } from 'lucide-react';

const DOCUMENTATION_TEXT = `====================================================================================================
               GOLDMAN SACHS GROUP, INC. — THREE-STATEMENT FINANCIAL MODEL PLATFORM
                           CORE ARCHITECTURE & TECHNICAL DOCUMENTATION (.TXT)
====================================================================================================

PROJECT OVERVIEW
----------------------------------------------------------------------------------------------------
The Three-Statement Financial Model is an institutional-grade, real-time interactive financial 
platform and modeling engine engineered to model the core financial statements of a global 
investment bank / financial institution (based on Goldman Sachs Group, Inc. operating segments and 
balance sheet dynamics).

Unlike static spreadsheet models that require manual recalculation or macro execution, this platform 
utilizes a real-time reactive calculation loop with a mathematical convergence engine. Whenever any 
macroeconomic driver or segment growth assumption is modified by the user, the engine instantaneously 
re-runs the entire multi-year forecast across all three statements (Income Statement, Cash Flow 
Statement, and Balance Sheet), recalculating circular debt/interest dependencies, balancing plugs, 
and updating 3D visualizations in sub-millisecond time.

====================================================================================================
SECTION 1: DETAILED BREAKDOWN OF EVERY PAGE & TAB IMPLEMENTATION
====================================================================================================

The platform is structured into an institutional top navbar, two persistent interactive 3D visual 
simulators, and 11 modular spreadsheet studio tabs.

1. EXECUTIVE DASHBOARD (\`src/components/tabs/SummaryAndRatiosTab.tsx\`)
   - What it implements: The high-level C-suite overview of the financial institution across both 
     historical (2020-2024) and projected (2025-2029) periods.
   - Key Features & KPIs:
     * Top-line Institutional KPIs: Total Revenue, Pre-Tax Earnings (EBT), Net Income, and Total Assets.
     * Core Financial Ratios Table: Return on Equity (ROE), Return on Tangible Equity (ROTE), 
       Efficiency Ratio (Operating Expenses / Revenue), Leverage Ratio (Assets / Equity), Tier 1 
       Capital Ratio (Regulatory Capital adequacy), and Book Value Per Share (BVPS).
     * Interactive Trend Charts (\`recharts\`): Multi-year Revenue Pillar Stacked Bar Chart, Net Income 
       vs. ROE Dual-Axis Line/Bar Chart, and Efficiency Ratio Trajectory.
     * DuPont Return on Equity Decomposition: Breaks down ROE into Net Profit Margin x Asset Turnover x 
       Financial Leverage to pinpoint exactly where shareholder value is generated.

2. DRIVERS & ASSUMPTIONS (\`src/components/tabs/AssumptionsTab.tsx\`)
   - What it implements: The primary control center where analysts input forecast growth rates, 
     operating margins, tax rates, capital allocation parameters, and interest rates for 2025-2029.
   - Color-Coding Convention: Strictly adheres to Wall Street financial modeling color conventions—
     all hardcoded editable assumptions and inputs are rendered in distinct institutional blue (\`#60a5fa\`).
   - Assumption Categories Controls:
     * Segment Revenue Growth Drivers (%): Global Banking & Markets, Asset & Wealth Management, Platform Solutions.
     * Cost & Credit Parameters (%): Compensation Ratio, Non-Compensation Expenses Ratio, Provision for Credit Losses.
     * Capital Expenditures & PP&E (%): CapEx as a % of Total Revenue, PP&E Depreciation Rate.
     * Balance Sheet & Working Capital Drivers (%): Trading Assets Growth, Loans & Receivables Growth, Deposits Growth, Trading Liabilities Growth.
     * Capital Allocation Ratios (%): Dividend Payout Ratio, Share Buyback Ratio.
     * Financing & Interest Rates (%): Long-Term Debt Interest Rate, Revolver Interest Rate, Revolver Minimum Cash Target ($M).
     * Reset to Institutional Defaults: Instant one-click restoration of baseline Goldman Sachs assumptions (\`GS_DEFAULT_ASSUMPTIONS\`).

3. REVENUE BUILD (\`src/components/tabs/RevenueBuildTab.tsx\`)
   - What it implements: The granular top-line revenue schedule showing exactly how total institutional 
     revenue is derived from core operating divisions.
   - Operating Segments Modeled:
     * Global Banking & Markets: Investment banking advisory (M&A), equity/debt underwriting, and FICC/Equities intermediation.
     * Asset & Wealth Management: Management and incentive fees across private banking and institutional asset management.
     * Platform Solutions: Transaction banking and consumer/corporate financial technology platforms.
   - Calculations: Displays dollar figures alongside Year-over-Year (YoY) segment growth rates and percentage share of total revenue.

4. INCOME STATEMENT (\`src/components/tabs/IncomeStatementTab.tsx\`)
   - What it implements: The full P&L (Profit and Loss) schedule tracing revenue down to Net Income.
   - Line Items & Mathematical Hierarchy:
     * (+) Total Revenue
     * (-) Provision for Credit Losses (Credit risk reserves)
     * (-) Compensation and Benefits Expense (Talent cost driver)
     * (-) Non-Compensation Operating Expenses (Technology, occupancy, legal, communications)
     * (=) Operating Income (EBIT equivalent before interest)
     * (-) Net Interest Expense (Dynamic figure derived iteratively from average debt balances)
     * (=) Pre-Tax Earnings (EBT)
     * (-) Provision for Taxes (Calculated using the dynamic annual tax rate)
     * (=) Net Income (Bottom-line earnings available to common shareholders)

5. PP&E & DEPRECIATION SCHEDULE (\`src/components/tabs/PPEAndDepreciationTab.tsx\`)
   - What it implements: The fixed asset roll-forward schedule tracking physical infrastructure, 
     technology hardware, real estate, and capital investment cycles.
   - Roll-Forward Formula:
     * Beginning PP&E Balance
     * (+) Capital Expenditures (CapEx - cash outflows invested in new fixed assets)
     * (-) Depreciation Expense (Non-cash allocation of asset cost over useful life)
     * (=) Ending PP&E Balance (Carried directly to the Non-Current Assets section of the Balance Sheet)

6. WORKING CAPITAL (\`src/components/tabs/WorkingCapitalTab.tsx\`)
   - What it implements: Traces changes in short-term operational assets and liabilities specific to 
     a financial institution to determine net cash impact from operational working capital.
   - Drivers Tracked:
     * Operational Assets: Trading Assets, Loans & Receivables.
     * Operational Liabilities: Deposits, Trading Liabilities.
     * Net Cash Flow Impact (\`workingCapitalChange\`): Calculates how net asset expansion consumes cash versus how deposit and liability growth provides operational funding.

7. DEBT & REVOLVER SCHEDULE (\`src/components/tabs/DebtAndRevolverTab.tsx\`)
   - What it implements: The full debt roll-forward schedule modeling capital structure, mandatory 
     amortization, new debt issuance, and the revolving credit facility (Revolver).
   - Core Mechanics & Circularity:
     * Long-Term Debt Roll-Forward: Beginning Balance - Mandatory Repayments + New Debt Issued = Ending Balance.
     * Revolving Credit Facility (The Balancing Plug): Automatically calculates required draws or paydowns based on whether ending cash before revolver meets the user-defined \`revolverMinimumCashTarget\`.
     * Circular Interest Calculation: Interest Expense = (Average Long-Term Debt x LT Rate) + (Average Revolver x Revolver Rate). Because average debt depends on the revolver draw, which depends on cash flow, which depends on net income, which depends on interest expense, this schedule showcases the convergence solver.

8. CASH FLOW STATEMENT (\`src/components/tabs/CashFlowTab.tsx\`)
   - What it implements: Traces the actual movement of cash across three core activities, bridging 
     accrual-based Net Income to actual ending bank liquidity.
   - Sections & Line Items:
     * Cash Flow from Operating Activities (CFO): Starts with Net Income, adds back non-cash Depreciation, and adds/subtracts the Net Change in Working Capital.
     * Cash Flow from Investing Activities (CFI): Subdivides into Capital Expenditures (-CapEx) and Other Investing Activities (-$900M institutional baseline).
     * Cash Flow from Financing Activities (CFF): Mandatory Debt Repayments (-), New Debt Issued (+), Common Stock Dividends Paid (-), Share Buybacks (-), and Net Revolver Draw / Paydown (+/-).
     * Net Change in Cash: CFO + CFI + CFF.
     * Cash Roll-Forward: Beginning Cash + Net Change in Cash = Ending Cash (Matches Balance Sheet Cash exactly).

9. BALANCE SHEET (\`src/components/tabs/BalanceSheetTab.tsx\`)
   - What it implements: The statement of financial position displaying Assets, Liabilities, and 
     Shareholders' Equity at year-end (\`A = L + E\`).
   - Line Items:
     * Assets: Cash and Cash Equivalents, Trading Assets, Loans & Receivables, PP&E (Net of Depreciation), Other Assets & Goodwill (\`bsTotalAssets\`).
     * Liabilities: Deposits, Trading Liabilities, Long-Term Debt, Revolving Credit Facility (\`bsTotalLiabilities\`).
     * Shareholders' Equity: Common Stock & Additional Paid-In Capital (APIC), Retained Earnings (\`bsTotalEquity\`).
     * Equilibrium Sanity Check Row (\`bsCheckRow\`): Calculates \`Total Assets - Total Liabilities - Total Equity\`. Universally enforced to equal \`$0.00\` across all historical and projected years. Displays a green institutional checkmark when balanced.

10. IBD INTERVIEW PREP & QUIZ ROOM (\`src/components/tabs/InterviewPrepTab.tsx\`)
    - What it implements: An interactive educational training center designed to prepare analysts and 
      associates for investment banking technical interviews.
    - Features:
      * Core Concept Walkthroughs: Comprehensive explanations of the 3-statement connection, circular references, balancing plugs, and valuation mechanics.
      * Interactive Multiple-Choice Quiz: Tests conceptual mastery of depreciation shocks, revolver logic, and Excel color-coding rules.
      * Instant Feedback & Confetti Celebration (\`canvas-confetti\`): Triggers institutional gold and emerald confetti particles upon scoring 100% on the conceptual quiz.

11. ARCHITECTURE & DOCUMENTATION (.TXT PAGE) (\`src/components/tabs/DocumentationTab.tsx\`)
    - What it implements: Dedicated in-app technical reference page presenting complete project documentation, page breakdowns, calculation mechanics, and tech stack mapping with one-click download and clipboard copy utilities.

12. PERSISTENT 3D SPLIT-SCREEN GRAPHICS PANELS (\`src/components/3d/\`)
    - Financial Nexus 3D (\`FinancialNexus3D.tsx\`): A live WebGL 3D scene displaying dynamic architectural towers representing the three revenue pillars. Tower heights smoothly animate up and down in real time as the user scrubs across years (2020 to 2029) or modifies revenue growth drivers. Includes a 3D Balance Scale that visually tilts if the balance sheet check row deviates from zero and breathes gently when balanced.
    - Depreciation Simulator 3D (\`DepreciationSimulator3D.tsx\`): An interactive step-by-step visualizer of the #1 investment banking interview question ("Walk me through a $X depreciation shock"). Allows users to adjust the depreciation shock ($5M to $100M) via a slider, then steps through the exact mathematical impact across Node 1 (Income Statement), Node 2 (Cash Flow Statement), and Node 3 (Balance Sheet Balance Check) with animated narrative explanations.

====================================================================================================
SECTION 2: HOW IT WORKS — CORE ENGINE & MATHEMATICAL FLOW
====================================================================================================

The entire financial model is driven by pure TypeScript functional calculation logic located inside 
\`src/engine/modelCalculator.ts\` and \`src/engine/gsFinancialData.ts\`.

A. THE REACTIVE PIPELINE (\`useMemo\`)
Whenever any state change occurs in \`assumptions\` (\`App.tsx\`), React triggers \`useMemo\`, invoking 
\`calculateFinancialModel(assumptions)\`. This function takes the historical actuals (\`GS_HISTORICAL_DATA\` 
for 2020-2024) and sequentially calculates each projection year (\`2025\` through \`2029\`).

B. SEQUENTIAL STATEMENT FLOW WITHIN EACH PROJECTION YEAR (\`year[idx]\`)
For each forecast year, the engine calculates items in strict accounting dependency order:
1. Revenue Build: Calculates each division using \`priorYear.segment * (1 + growthRate[idx])\`.
2. PP&E & Depreciation: Calculates CapEx based on \`% of Revenue\`, computes Depreciation expense based on \`depreciationRate * (beginningPPE + CapEx)\`, and derives \`endingPPE\`.
3. Operating Expenses & EBIT: Computes Credit Loss Provision and Compensation/Non-Compensation expenses based on \`% of Revenue\` to establish \`Operating Income Before Interest (EBIT)\`.
4. Working Capital Drivers: Expands Assets (\`Trading Assets\`, \`Loans & Receivables\`) and Liabilities (\`Deposits\`, \`Trading Liabilities\`) by user growth rates, computing the net operational cash impact (\`cfWorkingCapitalChange\`).

C. THE ITERATIVE CIRCULARITY SOLVER (\`modelCalculator.ts: lines 44-113\`)
In standard three-statement modeling, a circular reference exists:
\`Revolver Draw -> Average Debt -> Net Interest Expense -> Pre-Tax Earnings -> Net Income -> Cash Flow from Operations -> Ending Cash Before Revolver -> Revolver Draw\`.
Instead of requiring manual Excel iterative calculations or VBA macros, our engine implements a high-precision convergence loop:
1. Initializes \`endingRevolver = beginningRevolver\` and estimates initial \`interestExpense\`.
2. Enters a convergence loop (\`for let iter = 0; iter < 20; iter++\`):
   - Computes \`preTaxEarnings = Operating Income - interestExpense\`.
   - Computes \`taxExpense = preTaxEarnings * taxRate\` and \`netIncome = preTaxEarnings - taxExpense\`.
   - Computes \`CFO\`, \`CFI\`, and \`CFF before Revolver\` (\`Mandatory Repayments + Dividends + Buybacks\`).
   - Computes \`cashBeforeRevolver = beginningCash + CFO + CFI + CFF before Revolver\`.
   - Checks against \`revolverMinimumCashTarget\`:
     * If \`cashBeforeRevolver < targetCash\`: Draws from Revolver (\`revolverDrawOrPaydown = targetCash - cashBeforeRevolver\`).
     * If \`cashBeforeRevolver >= targetCash\`: Pays down existing Revolver up to \`beginningRevolver\`.
   - Updates \`endingRevolver\` and recalculates \`endingCash\`.
   - Recalculates exact average \`interestExpense\`:
     \`interestExpense = (begLT + endLT) * 0.5 * rateLT + (begRev + endRev) * 0.5 * rateRev\`.
   - Convergence Check: If both \`|endingRevolver - prevRevolver| < $0.001M\` and \`|interestExpense - prevInterest| < $0.001M\`, the loop terminates immediately (typically within 3 to 5 iterations, ensuring sub-cent accuracy).

D. THE BALANCE SHEET EQUILIBRIUM ENFORCEMENT (\`bsCheckRow\`)
Once the circular loop converges, the engine constructs the Balance Sheet:
- Total Assets = Cash + Trading Assets + Loans & Receivables + Ending PP&E + Other Assets/Goodwill.
- Total Equity = Common Stock/APIC + (Prior Retained Earnings + Net Income - Dividends Paid - Share Buybacks).
- Total Liabilities = Deposits + Trading Liabilities + Long-Term Debt + Revolver + Other Operating Liabilities.
- Sanity Check: \`bsCheckRow = round(Total Assets - Total Liabilities - Total Equity, 2)\`. Because the Revolver perfectly balances cash and Retained Earnings accumulates exact net income after dividends/buybacks, \`bsCheckRow\` universally equals \`$0.00\`.

E. MULTI-TAB EXCEL EXPORTER (\`src/engine/excelExporter.ts\`)
When the user clicks "Export Model (.xlsx)" in the top navbar, \`exportModelToExcel()\` uses \`SheetJS (xlsx)\` to convert the real-time calculated TypeScript objects (\`modelData\`) and \`assumptions\` into a professional multi-tab Excel workbook (\`GS_Three_Statement_Model.xlsx\`) with 6 distinct tabs:
1. Executive Summary & Ratios
2. Revenue & Drivers Assumptions
3. Income Statement
4. Cash Flow Statement
5. Balance Sheet & PP&E
6. Debt & Revolver Schedule

====================================================================================================
SECTION 3: TECH STACKS USED, PURPOSE, AND USAGE LOCATIONS
====================================================================================================

1. REACT 19 (\`react\`, \`react-dom\`)
   - Purpose: The core frontend UI library used for declarative component rendering, state management (\`useState\`), and memoized reactive calculations (\`useMemo\`).
   - Where Used: Throughout the entire application (\`src/main.tsx\`, \`src/App.tsx\`, and every component inside \`src/components/\`).

2. TYPESCRIPT (\`typescript\`, \`@types/...\`)
   - Purpose: Provides strict static type safety, interfaces, and data schemas for financial modeling (\`YearFinancialData\`, \`ModelAssumptions\`), preventing runtime calculation errors and ensuring exact property contracts across tables.
   - Where Used: Every source code file (\`.ts\` and \`.tsx\` across \`src/engine/\` and \`src/components/\`).

3. VITE 8 (\`vite\`, \`@vitejs/plugin-react\`)
   - Purpose: Next-generation frontend build tool and local development server providing instant Hot Module Replacement (HMR) and optimized production tree-shaking and bundle generation (\`npm run build\`).
   - Where Used: Project build configuration (\`vite.config.ts\`, \`package.json\`).

4. THREE.JS & REACT THREE FIBER (\`three\`, \`@react-three/fiber\`, \`@react-three/drei\`)
   - Purpose: 3D WebGL rendering engine and React reconciler for creating interactive 3D financial visualizations, custom meshes, lighting, shaders, and orbit controls directly inside browser canvas elements.
   - Where Used:
     * \`src/components/3d/FinancialNexus3D.tsx\`: Renders the 3D grid, dynamic revenue segment towers, and the 3D Balance Sheet scale.
     * \`src/components/3d/DepreciationSimulator3D.tsx\`: Provides 3D aesthetic container styling and spatial node transitions.

5. TAILWIND CSS v4 (\`tailwindcss\`, \`@tailwindcss/vite\`, \`clsx\`, \`tailwind-merge\`)
   - Purpose: Utility-first CSS framework and styling engine used to build the institutional dark-mode glassmorphism design system (\`#080c14\` background, \`#d4af37\` Goldman Sachs gold accents, slate borders, and custom scrollbars). \`clsx\` and \`tailwind-merge\` handle dynamic class merging without specificity conflicts.
   - Where Used: \`src/index.css\`, \`src/App.css\`, and className attributes across all components.

6. FRAMER MOTION (\`framer-motion\`)
   - Purpose: Animation library used for smooth layout transitions, step-by-step narrative panel animations, and interactive state changes without layout shift.
   - Where Used: \`src/components/3d/DepreciationSimulator3D.tsx\` (animated step transitions in the IBD walk-through simulator).

7. RECHARTS (\`recharts\`)
   - Purpose: Responsive, composable charting library built on React components and SVG elements for rendering interactive financial graphs.
   - Where Used: \`src/components/tabs/SummaryAndRatiosTab.tsx\` (Revenue Stacked Bar Chart, Net Income vs. ROE Dual-Axis Chart, Efficiency Ratio Line Chart).

8. SHEETJS (\`xlsx\`)
   - Purpose: Enterprise spreadsheet data processor used to generate, format, and download multi-sheet \`.xlsx\` Excel workbooks directly from client-side JavaScript memory.
   - Where Used: \`src/engine/excelExporter.ts\` (Invoked via the top navbar Export button).

9. LUCIDE REACT (\`lucide-react\`)
   - Purpose: Modern, crisp SVG icon library providing institutional iconography (Briefcase, Calculator, Building2, TrendingUp, HelpCircle, Award, Sparkles, Download, Play, etc.).
   - Where Used: Top navbar (\`src/components/layout/Navbar.tsx\`) and every tab/card header across \`src/components/tabs/\` and \`src/components/3d/\`.

10. CANVAS CONFETTI (\`canvas-confetti\`, \`@types/canvas-confetti\`)
    - Purpose: Lightweight, high-performance HTML5 canvas particle celebration engine.
    - Where Used: \`src/components/tabs/InterviewPrepTab.tsx\` (Triggers gold, white, and emerald confetti burst when an analyst scores 100% on the Three-Statement concepts quiz).

====================================================================================================
SUMMARY TABLE: QUICK DIRECTORY & FILE MAPPING
====================================================================================================
File Path                                              Primary Role / Responsibility
----------------------------------------------------------------------------------------------------
src/engine/gsFinancialData.ts                          Default assumptions, historical actuals, types
src/engine/modelCalculator.ts                          Iterative 3-statement circularity engine
src/engine/excelExporter.ts                            SheetJS multi-tab .xlsx workbook generator
src/components/layout/Navbar.tsx                       Top institutional navigation & export trigger
src/components/3d/FinancialNexus3D.tsx                 WebGL 3D Revenue towers & Balance Scale
src/components/3d/DepreciationSimulator3D.tsx          Walk Me Through $10 Depr interactive 3D flow
src/components/tabs/SummaryAndRatiosTab.tsx            Executive Dashboard, KPIs, charts, & DuPont
src/components/tabs/AssumptionsTab.tsx                 Editable drivers & blue-text input controls
src/components/tabs/RevenueBuildTab.tsx                Segment top-line revenue projection schedule
src/components/tabs/IncomeStatementTab.tsx             Full P&L statement down to Net Income
src/components/tabs/PPEAndDepreciationTab.tsx          Fixed asset & CapEx roll-forward schedule
src/components/tabs/WorkingCapitalTab.tsx              Trading assets, deposits, & cash flow impact
src/components/tabs/DebtAndRevolverTab.tsx             Debt roll-forward & Revolver balancing plug
src/components/tabs/CashFlowTab.tsx                    CFO, CFI, CFF, & ending cash reconciliation
src/components/tabs/BalanceSheetTab.tsx                Assets, Liabilities, Equity, & $0.00 check row
src/components/tabs/InterviewPrepTab.tsx               IBD interview walk-throughs & interactive quiz
src/components/tabs/DocumentationTab.tsx               In-app technical .txt reference documentation
====================================================================================================
END OF DOCUMENTATION — GOLDMAN SACHS GROUP, INC. INTERNAL INVESTMENT BANKING PLATFORM CORE MODEL v1.2
====================================================================================================`;

export const DocumentationTab: React.FC = () => {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(DOCUMENTATION_TEXT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const blob = new Blob([DOCUMENTATION_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'PROJECT_DOCUMENTATION.txt');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="glass-panel rounded-xl p-6 border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#d4af37] font-bold text-xs tracking-wider uppercase">
            <Terminal className="h-4 w-4" />
            <span>Architecture & System Specifications</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100 mt-1 flex items-center gap-2">
            Project Technical Documentation (.txt Page)
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Complete information on page implementations, 3-statement circularity calculations, and technology stacks.
          </p>
        </div>

        {/* Quick Action Utilities */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/80 text-slate-200 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4 text-slate-400" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Raw Text'}</span>
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#d4af37] to-[#bca030] text-[#080c14] font-bold rounded-lg text-xs transition-all duration-200 hover:opacity-90 cursor-pointer shadow-lg shadow-[#d4af37]/10"
          >
            <Download className="h-4 w-4" />
            <span>Download .txt File</span>
          </button>
        </div>
      </div>

      {/* Terminal / Plain Text Code Viewer */}
      <div className="glass-panel rounded-xl border-slate-800 overflow-hidden">
        <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            <span className="text-xs font-mono text-slate-400 ml-2 font-semibold">PROJECT_DOCUMENTATION.txt — UTF-8</span>
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#d4af37] bg-[#d4af37]/10 border border-[#d4af37]/25 px-2 py-0.5 rounded">
            Read-Only Reference
          </span>
        </div>
        <div className="p-6 bg-[#060911]/95 overflow-x-auto max-h-[750px] scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
          <pre className="text-[11px] font-mono leading-relaxed text-slate-300 whitespace-pre selection:bg-[#d4af37]/30 selection:text-white">
            {DOCUMENTATION_TEXT}
          </pre>
        </div>
      </div>
    </div>
  );
};
