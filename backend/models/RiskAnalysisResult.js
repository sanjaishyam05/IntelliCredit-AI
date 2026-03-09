const mongoose = require('mongoose');

const RiskAnalysisSchema = new mongoose.Schema({
  company: {
    type: mongoose.Schema.ObjectId,
    ref: 'Company',
    required: true
  },
  year: Number,
  ratios: {
    debtEquityRatio: Number,
    currentRatio: Number,
    interestCoverageRatio: Number,
    ebitdaMargin: Number,
    workingCapitalCycleDays: Number,
    loanToValueRatio: Number
  },
  fraudIndicators: [{
    indicator: String, // e.g., "GST Revenue Mismatch", "Circular Trading Pattern"
    severity: { type: String, enum: ['Low', 'Medium', 'High'] },
    description: String
  }],
  earlyWarningSignals: [{
    signal: String, // e.g., "Declining Revenue", "Delayed Statutory Filing"
    severity: { type: String, enum: ['Low', 'Medium', 'High'] },
    description: String
  }],
  dueDiligenceNotes: [{
    note: String,
    author: { type: mongoose.Schema.ObjectId, ref: 'User' },
    date: { type: Date, default: Date.now }
  }],
  compositeRiskScore: {
    score: Number, // 0-100
    category: { type: String, enum: ['Low Risk', 'Moderate Risk', 'High Risk'] },
    justification: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('RiskAnalysisResult', RiskAnalysisSchema);
