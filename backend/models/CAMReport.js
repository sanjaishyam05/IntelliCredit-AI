const mongoose = require('mongoose');

const CAMReportSchema = new mongoose.Schema({
  company: {
    type: mongoose.Schema.ObjectId,
    ref: 'Company',
    required: true
  },
  generatedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['Draft', 'Under Review', 'Approved', 'Rejected'],
    default: 'Draft'
  },
  content: {
    borrowerProfile: Object,
    industryAnalysis: Object,
    financialAnalysis: Object,
    promoterEvaluation: Object,
    riskAssessment: Object, // 5 Cs
    fraudCompliance: Array,
    externalIntelligence: Array,
    earlyWarningSignals: Array,
    collateralEvaluation: Object,
    finalRiskScore: Object,
    loanRecommendation: {
      amount: Number,
      interestRate: Number,
      tenureMonths: Number,
      category: String,
      justification: String
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  approvedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  },
  approvedAt: Date
});

module.exports = mongoose.model('CAMReport', CAMReportSchema);
