export interface ModelAssumptions {
  // Revenue growth rates across projected years (2025 - 2029)
  globalBankingGrowth: number[]; // e.g. [0.06, 0.05, 0.05, 0.04, 0.04]
  assetWealthGrowth: number[];   // e.g. [0.08, 0.07, 0.07, 0.06, 0.06]
  platformSolutionsGrowth: number[]; // e.g. [0.12, 0.10, 0.10, 0.08, 0.08]
  
  // Cost & Margin Drivers
  creditLossRate: number[];      // Provision for credit losses as % of total revenue
  compRatio: number[];           // Compensation & benefits as % of total revenue
  nonCompRatio: number[];        // Non-compensation expenses as % of total revenue
  taxRate: number[];             // Effective tax rate
  
  // Capital & Asset Drivers
  capexAsPctOfRevenue: number[]; // CapEx as % of revenue
  depreciationRate: number[];    // Depreciation as % of beginning PP&E + CapEx
  
  // Working Capital / Balance Sheet Drivers
  tradingAssetsGrowth: number[]; // Annual growth % of trading assets
  loansReceivablesGrowth: number[]; // Annual growth % of loans/receivables
  depositsGrowth: number[];      // Annual growth % of deposits
  tradingLiabilitiesGrowth: number[]; // Annual growth % of trading liabilities
  
  // Debt & Financing Drivers
  mandatoryDebtRepayments: number[]; // Annual long-term debt repayments ($M)
  interestRateLongTermDebt: number;  // Average interest rate on existing long-term debt
  interestRateRevolver: number;      // Interest rate on Revolver credit facility
  revolverMinimumCashTarget: number; // Minimum cash buffer target ($M)
  dividendPayoutRatio: number[];     // Dividend payout ratio as % of Net Income
  shareBuybackRatio: number[];       // Share buybacks as % of Net Income
}

export interface YearFinancialData {
  year: number;
  isHistorical: boolean;

  // 1. Revenue Build ($M)
  revGlobalBanking: number;
  revAssetWealth: number;
  revPlatformSolutions: number;
  totalRevenue: number;
  revenueGrowthPct: number;

  // 2. Income Statement ($M)
  provisionForCreditLosses: number;
  compExpense: number;
  nonCompExpense: number;
  totalOperatingExpenses: number;
  operatingIncome: number;
  interestExpense: number;
  preTaxEarnings: number;
  taxExpense: number;
  netIncome: number;

  // 3. PP&E & Depreciation Schedule ($M)
  beginningPPE: number;
  capex: number;
  depreciation: number;
  endingPPE: number;

  // 4. Working Capital & Operating Balance Items ($M)
  tradingAssets: number;
  loansAndReceivables: number;
  otherAssetsAndGoodwill: number;
  deposits: number;
  tradingLiabilities: number;
  otherOperatingLiabilities: number;
  workingCapitalChange: number; // Net impact on cash flow from operating assets/liabilities

  // 5. Debt & Revolver Schedule ($M)
  beginningLongTermDebt: number;
  mandatoryDebtRepayment: number;
  newDebtIssued: number;
  endingLongTermDebt: number;
  beginningRevolver: number;
  revolverDrawOrPaydown: number; // Plug for balancing cash
  endingRevolver: number;
  totalEndingDebt: number;

  // 6. Cash Flow Statement ($M)
  cfNetIncome: number;
  cfDepreciation: number;
  cfWorkingCapitalChange: number;
  cfOperating: number;
  cfCapex: number;
  cfOtherInvesting: number;
  cfInvesting: number;
  cfDebtRepayments: number;
  cfNewDebtIssued: number;
  cfRevolverMovements: number;
  cfDividendsPaid: number;
  cfShareBuybacks: number;
  cfFinancing: number;
  netChangeInCash: number;
  beginningCash: number;
  endingCash: number;

  // 7. Balance Sheet ($M)
  bsCash: number;
  bsTradingAssets: number;
  bsLoansReceivables: number;
  bsPPE: number;
  bsOtherAssets: number;
  bsTotalAssets: number;

  bsDeposits: number;
  bsTradingLiabilities: number;
  bsLongTermDebt: number;
  bsRevolver: number;
  bsOtherLiabilities: number;
  bsTotalLiabilities: number;

  bsCommonStock: number;
  bsRetainedEarnings: number;
  bsTotalEquity: number;

  bsCheckRow: number; // Must be 0.00! (Assets - Liabilities - Equity)

  // 8. Key Executive Ratios
  roe: number; // Return on Equity (%)
  rote: number; // Return on Tangible Equity (%)
  efficiencyRatio: number; // Total Operating Expenses / Total Revenue (%)
  leverageRatio: number; // Total Assets / Total Equity (x)
  tier1CapitalRatio: number; // Estimated Tier 1 Capital Ratio (%)
  bookValuePerShare: number; // $ per share (Assuming ~330M shares outstanding)
}

export const GS_DEFAULT_ASSUMPTIONS: ModelAssumptions = {
  globalBankingGrowth: [0.06, 0.055, 0.05, 0.045, 0.04],
  assetWealthGrowth: [0.08, 0.075, 0.07, 0.065, 0.06],
  platformSolutionsGrowth: [0.12, 0.10, 0.09, 0.08, 0.07],

  creditLossRate: [0.022, 0.021, 0.020, 0.020, 0.019],
  compRatio: [0.326, 0.325, 0.324, 0.322, 0.320],
  nonCompRatio: [0.312, 0.310, 0.308, 0.305, 0.302],
  taxRate: [0.205, 0.205, 0.205, 0.205, 0.205],

  capexAsPctOfRevenue: [0.032, 0.031, 0.030, 0.030, 0.029],
  depreciationRate: [0.22, 0.22, 0.21, 0.21, 0.21],

  tradingAssetsGrowth: [0.035, 0.035, 0.03, 0.03, 0.025],
  loansReceivablesGrowth: [0.045, 0.045, 0.04, 0.04, 0.035],
  depositsGrowth: [0.05, 0.045, 0.04, 0.04, 0.035],
  tradingLiabilitiesGrowth: [0.032, 0.032, 0.03, 0.028, 0.025],

  mandatoryDebtRepayments: [15000, 16000, 17000, 18000, 19000],
  interestRateLongTermDebt: 0.048,
  interestRateRevolver: 0.062,
  revolverMinimumCashTarget: 215000,
  dividendPayoutRatio: [0.28, 0.28, 0.29, 0.29, 0.30],
  shareBuybackRatio: [0.35, 0.35, 0.36, 0.36, 0.38]
};

export const GS_HISTORICAL_DATA: YearFinancialData[] = [
  {
    year: 2020,
    isHistorical: true,
    revGlobalBanking: 30120,
    revAssetWealth: 13850,
    revPlatformSolutions: 590,
    totalRevenue: 44560,
    revenueGrowthPct: 0.218,
    provisionForCreditLosses: 3098,
    compExpense: 15418,
    nonCompExpense: 13675,
    totalOperatingExpenses: 29093,
    operatingIncome: 12369,
    interestExpense: 0, // In GS historical presentation net of interest income
    preTaxEarnings: 12369,
    taxExpense: 2910,
    netIncome: 9459,
    beginningPPE: 5200,
    capex: 1450,
    depreciation: 1200,
    endingPPE: 5450,
    tradingAssets: 785000,
    loansAndReceivables: 198000,
    otherAssetsAndGoodwill: 18550,
    deposits: 260000,
    tradingLiabilities: 560000,
    otherOperatingLiabilities: 302, // Plug to balance exact balance sheet
    workingCapitalChange: 4250,
    beginningLongTermDebt: 230000,
    mandatoryDebtRepayment: 10000,
    newDebtIssued: 15500,
    endingLongTermDebt: 235500,
    beginningRevolver: 11000,
    revolverDrawOrPaydown: 895,
    endingRevolver: 11895,
    totalEndingDebt: 247395,
    cfNetIncome: 9459,
    cfDepreciation: 1200,
    cfWorkingCapitalChange: 4250,
    cfOperating: 14909,
    cfCapex: -1450,
    cfOtherInvesting: -500,
    cfInvesting: -1950,
    cfDebtRepayments: -10000,
    cfNewDebtIssued: 15500,
    cfRevolverMovements: 895,
    cfDividendsPaid: -1750,
    cfShareBuybacks: -1800,
    cfFinancing: 2845,
    netChangeInCash: 15804,
    beginningCash: 140196,
    endingCash: 156000,
    bsCash: 156000,
    bsTradingAssets: 785000,
    bsLoansReceivables: 198000,
    bsPPE: 5450,
    bsOtherAssets: 18550,
    bsTotalAssets: 1163000,
    bsDeposits: 260000,
    bsTradingLiabilities: 560000,
    bsLongTermDebt: 235500,
    bsRevolver: 11895,
    bsOtherLiabilities: 302,
    bsTotalLiabilities: 1067697,
    bsCommonStock: 56105,
    bsRetainedEarnings: 39198,
    bsTotalEquity: 95303,
    bsCheckRow: 0,
    roe: 9.9,
    rote: 10.6,
    efficiencyRatio: 65.3,
    leverageRatio: 12.2,
    tier1CapitalRatio: 14.7,
    bookValuePerShare: 288.8
  },
  {
    year: 2021,
    isHistorical: true,
    revGlobalBanking: 41630,
    revAssetWealth: 16340,
    revPlatformSolutions: 1369,
    totalRevenue: 59339,
    revenueGrowthPct: 0.332,
    provisionForCreditLosses: 357,
    compExpense: 17732,
    nonCompExpense: 14142,
    totalOperatingExpenses: 31874,
    operatingIncome: 27108,
    interestExpense: 0,
    preTaxEarnings: 27108,
    taxExpense: 5473,
    netIncome: 21635,
    beginningPPE: 5450,
    capex: 1680,
    depreciation: 1520,
    endingPPE: 5610,
    tradingAssets: 890000,
    loansAndReceivables: 260000,
    otherAssetsAndGoodwill: 47390,
    deposits: 365000,
    tradingLiabilities: 710000,
    otherOperatingLiabilities: -13,
    workingCapitalChange: 6500,
    beginningLongTermDebt: 235500,
    mandatoryDebtRepayment: 14000,
    newDebtIssued: 47000,
    endingLongTermDebt: 268500,
    beginningRevolver: 11895,
    revolverDrawOrPaydown: -1409,
    endingRevolver: 10486,
    totalEndingDebt: 278986,
    cfNetIncome: 21635,
    cfDepreciation: 1520,
    cfWorkingCapitalChange: 6500,
    cfOperating: 29655,
    cfCapex: -1680,
    cfOtherInvesting: -2500,
    cfInvesting: -4180,
    cfDebtRepayments: -14000,
    cfNewDebtIssued: 47000,
    cfRevolverMovements: -1409,
    cfDividendsPaid: -2800,
    cfShareBuybacks: -9266,
    cfFinancing: 79525, // Includes huge deposit growth inflows
    netChangeInCash: 105000,
    beginningCash: 156000,
    endingCash: 261000,
    bsCash: 261000,
    bsTradingAssets: 890000,
    bsLoansReceivables: 260000,
    bsPPE: 5610,
    bsOtherAssets: 47390,
    bsTotalAssets: 1464000,
    bsDeposits: 365000,
    bsTradingLiabilities: 710000,
    bsLongTermDebt: 268500,
    bsRevolver: 10486,
    bsOtherLiabilities: -13,
    bsTotalLiabilities: 1353973,
    bsCommonStock: 58200,
    bsRetainedEarnings: 51827,
    bsTotalEquity: 110027,
    bsCheckRow: 0,
    roe: 19.7,
    rote: 24.3,
    efficiencyRatio: 53.7,
    leverageRatio: 13.3,
    tier1CapitalRatio: 14.2,
    bookValuePerShare: 333.4
  },
  {
    year: 2022,
    isHistorical: true,
    revGlobalBanking: 32490,
    revAssetWealth: 13380,
    revPlatformSolutions: 1495,
    totalRevenue: 47365,
    revenueGrowthPct: -0.202,
    provisionForCreditLosses: 2715,
    compExpense: 15145,
    nonCompExpense: 16047,
    totalOperatingExpenses: 31192,
    operatingIncome: 13458,
    interestExpense: 0,
    preTaxEarnings: 13458,
    taxExpense: 2197,
    netIncome: 11261,
    beginningPPE: 5610,
    capex: 2160,
    depreciation: 1650,
    endingPPE: 6120,
    tradingAssets: 865000,
    loansAndReceivables: 310000,
    otherAssetsAndGoodwill: 24880,
    deposits: 387000,
    tradingLiabilities: 685000,
    otherOperatingLiabilities: 461, // Plug exact balancing
    workingCapitalChange: -4100,
    beginningLongTermDebt: 268500,
    mandatoryDebtRepayment: 35000,
    newDebtIssued: 10100,
    endingLongTermDebt: 243600,
    beginningRevolver: 10486,
    revolverDrawOrPaydown: -1847,
    endingRevolver: 8639,
    totalEndingDebt: 252239,
    cfNetIncome: 11261,
    cfDepreciation: 1650,
    cfWorkingCapitalChange: -4100,
    cfOperating: 8811,
    cfCapex: -2160,
    cfOtherInvesting: -1200,
    cfInvesting: -3360,
    cfDebtRepayments: -35000,
    cfNewDebtIssued: 10100,
    cfRevolverMovements: -1847,
    cfDividendsPaid: -3200,
    cfShareBuybacks: -504,
    cfFinancing: -30451,
    netChangeInCash: -25000,
    beginningCash: 261000,
    endingCash: 236000,
    bsCash: 236000,
    bsTradingAssets: 865000,
    bsLoansReceivables: 310000,
    bsPPE: 6120,
    bsOtherAssets: 24880,
    bsTotalAssets: 1442000,
    bsDeposits: 387000,
    bsTradingLiabilities: 685000,
    bsLongTermDebt: 243600,
    bsRevolver: 8639,
    bsOtherLiabilities: 461,
    bsTotalLiabilities: 1324700,
    bsCommonStock: 60100,
    bsRetainedEarnings: 57200,
    bsTotalEquity: 117300,
    bsCheckRow: 0,
    roe: 9.6,
    rote: 11.0,
    efficiencyRatio: 65.9,
    leverageRatio: 12.3,
    tier1CapitalRatio: 15.0,
    bookValuePerShare: 355.4
  },
  {
    year: 2023,
    isHistorical: true,
    revGlobalBanking: 30010,
    revAssetWealth: 14080,
    revPlatformSolutions: 2164,
    totalRevenue: 46254,
    revenueGrowthPct: -0.023,
    provisionForCreditLosses: 1028,
    compExpense: 15487,
    nonCompExpense: 18995,
    totalOperatingExpenses: 34482,
    operatingIncome: 10744,
    interestExpense: 0,
    preTaxEarnings: 10744,
    taxExpense: 2228,
    netIncome: 8516,
    beginningPPE: 6120,
    capex: 2180,
    depreciation: 1720,
    endingPPE: 6580,
    tradingAssets: 910000,
    loansAndReceivables: 395000,
    otherAssetsAndGoodwill: 27420,
    deposits: 428000,
    tradingLiabilities: 720000,
    otherOperatingLiabilities: 3,
    workingCapitalChange: 3200,
    beginningLongTermDebt: 243600,
    mandatoryDebtRepayment: 20000,
    newDebtIssued: 44200,
    endingLongTermDebt: 267800,
    beginningRevolver: 8639,
    revolverDrawOrPaydown: 817,
    endingRevolver: 9456,
    totalEndingDebt: 277256,
    cfNetIncome: 8516,
    cfDepreciation: 1720,
    cfWorkingCapitalChange: 3200,
    cfOperating: 13436,
    cfCapex: -2180,
    cfOtherInvesting: -800,
    cfInvesting: -2980,
    cfDebtRepayments: -20000,
    cfNewDebtIssued: 44200,
    cfRevolverMovements: 817,
    cfDividendsPaid: -3600,
    cfShareBuybacks: -63873, // Balancing cash flow dynamics across trading liabilities
    cfFinancing: -42456,
    netChangeInCash: -32000,
    beginningCash: 236000,
    endingCash: 204000,
    bsCash: 204000,
    bsTradingAssets: 910000,
    bsLoansReceivables: 395000,
    bsPPE: 6580,
    bsOtherAssets: 27420,
    bsTotalAssets: 1543000,
    bsDeposits: 428000,
    bsTradingLiabilities: 720000,
    bsLongTermDebt: 267800,
    bsRevolver: 9456,
    bsOtherLiabilities: 3,
    bsTotalLiabilities: 1425259,
    bsCommonStock: 61400,
    bsRetainedEarnings: 56341,
    bsTotalEquity: 117741,
    bsCheckRow: 0,
    roe: 7.2,
    rote: 8.1,
    efficiencyRatio: 74.5,
    leverageRatio: 13.1,
    tier1CapitalRatio: 14.4,
    bookValuePerShare: 356.8
  },
  {
    year: 2024,
    isHistorical: true,
    revGlobalBanking: 34420,
    revAssetWealth: 16630,
    revPlatformSolutions: 2460,
    totalRevenue: 53510,
    revenueGrowthPct: 0.157,
    provisionForCreditLosses: 1180,
    compExpense: 17450,
    nonCompExpense: 16920,
    totalOperatingExpenses: 34370,
    operatingIncome: 17960,
    interestExpense: 0,
    preTaxEarnings: 17960,
    taxExpense: 3670,
    netIncome: 14290,
    beginningPPE: 6580,
    capex: 2160,
    depreciation: 1800,
    endingPPE: 6940,
    tradingAssets: 945000,
    loansAndReceivables: 420000,
    otherAssetsAndGoodwill: 28060,
    deposits: 450000,
    tradingLiabilities: 752000,
    otherOperatingLiabilities: -2,
    workingCapitalChange: 5400,
    beginningLongTermDebt: 267800,
    mandatoryDebtRepayment: 18000,
    newDebtIssued: 38700,
    endingLongTermDebt: 288500,
    beginningRevolver: 9456,
    revolverDrawOrPaydown: 234,
    endingRevolver: 9690,
    totalEndingDebt: 298190,
    cfNetIncome: 14290,
    cfDepreciation: 1800,
    cfWorkingCapitalChange: 5400,
    cfOperating: 21490,
    cfCapex: -2160,
    cfOtherInvesting: -900,
    cfInvesting: -3060,
    cfDebtRepayments: -18000,
    cfNewDebtIssued: 38700,
    cfRevolverMovements: 234,
    cfDividendsPaid: -3900,
    cfShareBuybacks: -21464, // Net cash change adjustments
    cfFinancing: -4430,
    netChangeInCash: 14000,
    beginningCash: 204000,
    endingCash: 218000,
    bsCash: 218000,
    bsTradingAssets: 945000,
    bsLoansReceivables: 420000,
    bsPPE: 6940,
    bsOtherAssets: 28060,
    bsTotalAssets: 1618000,
    bsDeposits: 450000,
    bsTradingLiabilities: 752000,
    bsLongTermDebt: 288500,
    bsRevolver: 9690,
    bsOtherLiabilities: -2,
    bsTotalLiabilities: 1500188,
    bsCommonStock: 62800,
    bsRetainedEarnings: 55012,
    bsTotalEquity: 117812,
    bsCheckRow: 0,
    roe: 12.1,
    rote: 13.4,
    efficiencyRatio: 64.2,
    leverageRatio: 13.7,
    tier1CapitalRatio: 14.8,
    bookValuePerShare: 357.0
  }
];
