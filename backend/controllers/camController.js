const CAMReport = require('../models/CAMReport');
const Company = require('../models/Company');
const RiskAnalysisResult = require('../models/RiskAnalysisResult');
const FinancialData = require('../models/FinancialData');

// @desc    Generate CAM Report
// @route   POST /api/v1/cam/generate
// @access  Private (Credit Manager)
exports.generateCAM = async (req, res) => {
  try {
    const { companyId } = req.body;

    const company = await Company.findById(companyId);
    if (!company) return res.status(404).json({ success: false, message: 'Company not found' });

    const riskAnalysis = await RiskAnalysisResult.findOne({ company: companyId }).sort({ createdAt: -1 });
    const financialData = await FinancialData.findOne({ company: companyId }).sort({ createdAt: -1 });

    if (!riskAnalysis || !financialData) {
       return res.status(400).json({ success: false, message: 'Must run financial & risk analysis before generating CAM' });
    }

    // Construct the CAM Content based on Indian Banking Standards
    const camContent = {
       borrowerProfile: {
         name: company.name,
         industry: company.industry,
         businessModel: company.businessModel,
         yearsOfOperation: company.yearsOfOperation
       },
       industryAnalysis: {
         trends: "Positive growth expected in the sector.",
         risks: "Moderate regulatory risks."
       },
       financialAnalysis: {
          revenue: financialData.revenue,
          ebitda: financialData.ebitda,
          netProfit: financialData.netProfit,
          debtEquityRatio: riskAnalysis.ratios.debtEquityRatio,
          currentRatio: riskAnalysis.ratios.currentRatio,
          interestCoverageRatio: riskAnalysis.ratios.interestCoverageRatio
       },
       promoterEvaluation: company.promoters,
       riskAssessment: {
         Character: 'Satisfactory management history',
         Capacity: 'Sufficient cash flow to service debt',
         Capital: 'Adequate promoter equity',
         Collateral: 'Subject to property valuation',
         Conditions: 'Favorable market conditions'
       },
       fraudCompliance: riskAnalysis.fraudIndicators,
       earlyWarningSignals: riskAnalysis.earlyWarningSignals,
       finalRiskScore: riskAnalysis.compositeRiskScore,
       loanRecommendation: {
          amount: financialData.revenue ? financialData.revenue * 0.2 : 0, // 20% of revenue as mock limit
          interestRate: riskAnalysis.compositeRiskScore.category === 'Low Risk' ? 8.5 : 10.5,
          tenureMonths: 60,
          category: riskAnalysis.compositeRiskScore.category,
          justification: 'Analysis aligned with Ind AS guidelines.'
       }
    };

    const camReport = await CAMReport.create({
      company: companyId,
      generatedBy: req.user._id,
      content: camContent,
      status: 'Draft'
    });

    res.status(201).json({ success: true, data: camReport });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get CAM Report for Company
// @route   GET /api/v1/cam/:companyId
// @access  Private
exports.getCAMByCompanyId = async (req, res) => {
  try {
    const report = await CAMReport.findOne({ company: req.params.companyId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: report });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
