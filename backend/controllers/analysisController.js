const CAMReport = require('../models/CAMReport');
const FinancialData = require('../models/FinancialData');
const RiskAnalysisResult = require('../models/RiskAnalysisResult');
const Company = require('../models/Company');

// Mock Analysis Function that simulates calculating Indian ratios and finding fraud
exports.runAnalysis = async (req, res) => {
  try {
    const { companyId, year } = req.body;

    const company = await Company.findById(companyId);
    if (!company) return res.status(404).json({ success: false, message: 'Company not found' });

    // In a real scenario, this data would be populated by the Document OCR step
    // We'll mock creating FinancialData and RiskAnalysisResult if they don't exist
    let financialData = await FinancialData.findOne({ company: companyId, year });
    
    if (!financialData) {
      financialData = await FinancialData.create({
        company: companyId,
        year: year || new Date().getFullYear(),
        revenue: 100000000, // ₹10 Crore
        netProfit: 15000000, // ₹1.5 Crore
        ebitda: 25000000, // ₹2.5 Crore
        totalAssets: 500000000, // ₹50 Crore
        totalLiabilities: 300000000, // ₹30 Crore
        totalEquity: 200000000, // ₹20 Crore
        shortTermDebt: 50000000, // ₹5 Crore
        longTermDebt: 100000000, // ₹10 Crore
        interestExpense: 10000000, // ₹1 Crore
        currentAssets: 150000000, // ₹15 Crore
        currentLiabilities: 80000000, // ₹8 Crore
        operatingCashFlow: 18000000, // ₹1.8 Crore
        gstInflow: 90000000, // ₹9 Crore
        bankInflow: 95000000 // ₹9.5 Crore
      });
    }

    // Calculate Indian Financial Ratios
    const debtEquityRatio = (financialData.shortTermDebt + financialData.longTermDebt) / financialData.totalEquity;
    const currentRatio = financialData.currentAssets / financialData.currentLiabilities;
    const interestCoverageRatio = financialData.ebitda / financialData.interestExpense;
    const ebitdaMargin = (financialData.ebitda / financialData.revenue) * 100;

    // Determine Fraud & Early Warning Signals
    const fraudIndicators = [];
    if (financialData.gstInflow < financialData.revenue * 0.9) {
      fraudIndicators.push({
        indicator: 'GST Revenue Mismatch',
        severity: 'High',
        description: 'Reported revenue is >10% higher than GST inflows, suggesting potential revenue inflation.'
      });
    }

    const earlyWarningSignals = [];
    if (debtEquityRatio > 2) {
       earlyWarningSignals.push({
         signal: 'High Leverage',
         severity: 'High',
         description: 'Debt-Equity ratio exceeds Indian banking norms of 2:1.'
       });
    }

    // Determine Composite Risk Score
    let score = 80; // Start at 80/100
    if (fraudIndicators.length > 0) score -= 30;
    if (interestCoverageRatio < 1.5) score -= 20;

    let category = 'Low Risk';
    if (score < 50) category = 'High Risk';
    else if (score < 75) category = 'Moderate Risk';

    const existingAnalysis = await RiskAnalysisResult.findOne({ company: companyId, year });
    let riskAnalysisResult;

    if (existingAnalysis) {
      riskAnalysisResult = await RiskAnalysisResult.findByIdAndUpdate(existingAnalysis._id, {
        ratios: { debtEquityRatio, currentRatio, interestCoverageRatio, ebitdaMargin },
        fraudIndicators,
        earlyWarningSignals,
        compositeRiskScore: { score, category, justification: 'Generated via AI mock analysis based on Ind AS standards.' }
      }, { new: true });
    } else {
      riskAnalysisResult = await RiskAnalysisResult.create({
        company: companyId,
        year: year || new Date().getFullYear(),
        ratios: { debtEquityRatio, currentRatio, interestCoverageRatio, ebitdaMargin },
        fraudIndicators,
        earlyWarningSignals,
        compositeRiskScore: { score, category, justification: 'Generated via AI mock analysis based on Ind AS standards.' }
      });
    }

    res.status(200).json({ success: true, data: { financialData, riskAnalysisResult } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAnalysisByCompanyId = async (req, res) => {
  try {
    const analysis = await RiskAnalysisResult.findOne({ company: req.params.companyId }).sort({ createdAt: -1 });
    const financialData = await FinancialData.findOne({ company: req.params.companyId }).sort({ createdAt: -1 });
    
    res.status(200).json({ success: true, data: { analysis, financialData } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
