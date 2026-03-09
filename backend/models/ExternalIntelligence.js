const mongoose = require('mongoose');

const ExternalIntelligenceSchema = new mongoose.Schema({
  company: {
    type: mongoose.Schema.ObjectId,
    ref: 'Company',
    required: true
  },
  source: String, // e.g., 'News Article', 'MCA Records', 'Litigation Database'
  title: String,
  summary: String,
  sentiment: {
    type: String,
    enum: ['Positive', 'Neutral', 'Negative']
  },
  dateGathered: {
    type: Date,
    default: Date.now
  },
  url: String
});

module.exports = mongoose.model('ExternalIntelligence', ExternalIntelligenceSchema);
