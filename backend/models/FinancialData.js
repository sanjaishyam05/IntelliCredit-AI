const mongoose = require('mongoose');

const FinancialDataSchema = new mongoose.Schema({
  company: {
    type: mongoose.Schema.ObjectId,
    ref: 'Company',
    required: true
  },
  documentSource: {
    type: mongoose.Schema.ObjectId,
    ref: 'Document'
  },
  year: Number,
  revenue: Number,
  netProfit: Number,
  ebitda: Number,
  totalAssets: Number,
  totalLiabilities: Number,
  totalEquity: Number,
  shortTermDebt: Number,
  longTermDebt: Number,
  interestExpense: Number,
  currentAssets: Number,
  currentLiabilities: Number,
  operatingCashFlow: Number,
  gstInflow: Number, // Extracted from GST
  bankInflow: Number, // Extracted from Bank Statements
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('FinancialData', FinancialDataSchema);
