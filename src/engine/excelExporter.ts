import * as XLSX from 'xlsx';
import type { YearFinancialData, ModelAssumptions } from './gsFinancialData';

export function exportModelToExcel(data: YearFinancialData[], assumptions: ModelAssumptions) {
  const wb = XLSX.utils.book_new();

  // Helper to format percentage
  const pct = (v: number) => `${(v * 100).toFixed(1)}%`;
  const curr = (v: number) => `$${Math.round(v).toLocaleString()}`;

  // 1. Summary Sheet
  const summaryRows = [
    ['GOLDMAN SACHS GROUP, INC. - THREE-STATEMENT FINANCIAL MODEL SUMMARY (FY 2020 - FY 2029)'],
    ['All figures in Millions USD ($M), except per-share and ratio figures'],
    [],
    ['Year', ...data.map(d => d.year)],
    ['Type', ...data.map(d => d.isHistorical ? 'Historical' : 'Projected')],
    [],
    ['KEY PERFORMANCE METRICS'],
    ['Total Net Revenues', ...data.map(d => curr(d.totalRevenue))],
    ['Revenue Growth %', ...data.map(d => pct(d.revenueGrowthPct))],
    ['Net Income', ...data.map(d => curr(d.netIncome))],
    ['Efficiency Ratio', ...data.map(d => pct(d.efficiencyRatio / 100))],
    ['Return on Equity (ROE)', ...data.map(d => pct(d.roe / 100))],
    ['Return on Tangible Equity (ROTE)', ...data.map(d => pct(d.rote / 100))],
    ['Tier 1 Capital Ratio', ...data.map(d => pct(d.tier1CapitalRatio / 100))],
    ['Book Value per Share', ...data.map(d => `$${d.bookValuePerShare.toFixed(2)}`)],
    [],
    ['BALANCE SHEET SANITY CHECK'],
    ['Assets - Liabilities - Equity ($)', ...data.map(d => d.bsCheckRow === 0 ? 'BALANCED ($0.00)' : `$${d.bsCheckRow}`)]
  ];
  const summarySheet = XLSX.utils.aoa_to_sheet(summaryRows);
  XLSX.utils.book_append_sheet(wb, summarySheet, 'Executive Summary');

  // 2. Assumptions Sheet
  const assumptionsRows = [
    ['GOLDMAN SACHS MODEL DRIVERS & ASSUMPTIONS (2025 - 2029)'],
    ['Color Code Convention: Blue text denotes model assumptions/inputs.'],
    [],
    ['Assumption Category', '2025', '2026', '2027', '2028', '2029'],
    ['Global Banking & Markets Growth %', ...assumptions.globalBankingGrowth.map(pct)],
    ['Asset & Wealth Management Growth %', ...assumptions.assetWealthGrowth.map(pct)],
    ['Platform Solutions Growth %', ...assumptions.platformSolutionsGrowth.map(pct)],
    ['Provision for Credit Losses (% of Revenue)', ...assumptions.creditLossRate.map(pct)],
    ['Compensation Expense (% of Revenue)', ...assumptions.compRatio.map(pct)],
    ['Non-Compensation Expense (% of Revenue)', ...assumptions.nonCompRatio.map(pct)],
    ['Effective Tax Rate %', ...assumptions.taxRate.map(pct)],
    ['CapEx (% of Revenue)', ...assumptions.capexAsPctOfRevenue.map(pct)],
    ['Depreciation Rate (% of PP&E)', ...assumptions.depreciationRate.map(pct)],
    ['Trading Assets Growth %', ...assumptions.tradingAssetsGrowth.map(pct)],
    ['Loans & Receivables Growth %', ...assumptions.loansReceivablesGrowth.map(pct)],
    ['Deposits Growth %', ...assumptions.depositsGrowth.map(pct)],
    ['Trading Liabilities Growth %', ...assumptions.tradingLiabilitiesGrowth.map(pct)],
    ['Long-Term Debt Interest Rate %', pct(assumptions.interestRateLongTermDebt)],
    ['Revolver Interest Rate %', pct(assumptions.interestRateRevolver)],
    ['Minimum Cash Target ($M)', curr(assumptions.revolverMinimumCashTarget)],
    ['Dividend Payout Ratio %', ...assumptions.dividendPayoutRatio.map(pct)],
    ['Share Buyback Ratio %', ...assumptions.shareBuybackRatio.map(pct)]
  ];
  const assumptionsSheet = XLSX.utils.aoa_to_sheet(assumptionsRows);
  XLSX.utils.book_append_sheet(wb, assumptionsSheet, 'Drivers & Assumptions');

  // 3. Three Statements (Combined Detailed View)
  const stmtRows = [
    ['GOLDMAN SACHS DETAILED THREE-STATEMENT MODEL'],
    [],
    ['Year', ...data.map(d => d.year)],
    ['Type', ...data.map(d => d.isHistorical ? 'Historical' : 'Projected')],
    [],
    ['INCOME STATEMENT ($M)'],
    ['Global Banking & Markets Revenue', ...data.map(d => d.revGlobalBanking)],
    ['Asset & Wealth Management Revenue', ...data.map(d => d.revAssetWealth)],
    ['Platform Solutions Revenue', ...data.map(d => d.revPlatformSolutions)],
    ['Total Net Revenues', ...data.map(d => d.totalRevenue)],
    ['Provision for Credit Losses', ...data.map(d => d.provisionForCreditLosses)],
    ['Compensation & Benefits', ...data.map(d => d.compExpense)],
    ['Non-Compensation Expenses', ...data.map(d => d.nonCompExpense)],
    ['Total Operating Expenses', ...data.map(d => d.totalOperatingExpenses)],
    ['Operating Income', ...data.map(d => d.operatingIncome)],
    ['Interest Expense (Revolver + Debt)', ...data.map(d => d.interestExpense)],
    ['Pre-Tax Earnings (EBT)', ...data.map(d => d.preTaxEarnings)],
    ['Taxes Paid', ...data.map(d => d.taxExpense)],
    ['Net Income', ...data.map(d => d.netIncome)],
    [],
    ['BALANCE SHEET ($M)'],
    ['Cash & Cash Equivalents', ...data.map(d => d.bsCash)],
    ['Trading Assets', ...data.map(d => d.bsTradingAssets)],
    ['Loans & Receivables', ...data.map(d => d.bsLoansReceivables)],
    ['Property, Plant & Equipment (Net)', ...data.map(d => d.bsPPE)],
    ['Goodwill & Other Assets', ...data.map(d => d.bsOtherAssets)],
    ['TOTAL ASSETS', ...data.map(d => d.bsTotalAssets)],
    [],
    ['Customer Deposits', ...data.map(d => d.bsDeposits)],
    ['Trading Liabilities', ...data.map(d => d.bsTradingLiabilities)],
    ['Long-Term Borrowings (Debt)', ...data.map(d => d.bsLongTermDebt)],
    ['Revolver Debt', ...data.map(d => d.bsRevolver)],
    ['Other Liabilities (Balancing Column)', ...data.map(d => d.bsOtherLiabilities)],
    ['TOTAL LIABILITIES', ...data.map(d => d.bsTotalLiabilities)],
    [],
    ['Common Stock & APIC', ...data.map(d => d.bsCommonStock)],
    ['Retained Earnings', ...data.map(d => d.bsRetainedEarnings)],
    ['TOTAL SHAREHOLDERS EQUITY', ...data.map(d => d.bsTotalEquity)],
    ['TOTAL LIABILITIES & EQUITY', ...data.map(d => d.bsTotalLiabilities + d.bsTotalEquity)],
    ['BALANCE SHEET SANITY CHECK', ...data.map(d => d.bsCheckRow)],
    [],
    ['CASH FLOW STATEMENT ($M)'],
    ['Net Income', ...data.map(d => d.cfNetIncome)],
    ['Add: Depreciation', ...data.map(d => d.cfDepreciation)],
    ['Changes in Working Capital', ...data.map(d => d.cfWorkingCapitalChange)],
    ['Cash from Operating Activities', ...data.map(d => d.cfOperating)],
    ['Capital Expenditures (CapEx)', ...data.map(d => d.cfCapex)],
    ['Other Investing Activities', ...data.map(d => d.cfOtherInvesting)],
    ['Cash from Investing Activities', ...data.map(d => d.cfInvesting)],
    ['Repayments of Long-Term Debt', ...data.map(d => d.cfDebtRepayments)],
    ['Issuance of New Long-Term Debt', ...data.map(d => d.cfNewDebtIssued)],
    ['Net Draw/Paydown on Revolver', ...data.map(d => d.cfRevolverMovements)],
    ['Dividends Paid', ...data.map(d => d.cfDividendsPaid)],
    ['Share Buybacks', ...data.map(d => d.cfShareBuybacks)],
    ['Cash from Financing Activities', ...data.map(d => d.cfFinancing)],
    ['Net Change in Cash', ...data.map(d => d.netChangeInCash)],
    ['Beginning Cash Balance', ...data.map(d => d.beginningCash)],
    ['Ending Cash Balance', ...data.map(d => d.endingCash)]
  ];
  const stmtSheet = XLSX.utils.aoa_to_sheet(stmtRows);
  XLSX.utils.book_append_sheet(wb, stmtSheet, 'Financial Statements');

  // Trigger Excel download
  XLSX.writeFile(wb, `GS_ThreeStatementModel_${new Date().getFullYear()}.xlsx`);
}
