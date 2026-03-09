const mongoose = require('mongoose');

const DocumentSchema = new mongoose.Schema({
  company: {
    type: mongoose.Schema.ObjectId,
    ref: 'Company',
    required: true
  },
  filename: {
    type: String,
    required: true
  },
  originalName: String,
  path: String,
  mimetype: String,
  size: Number,
  docType: {
    type: String,
    enum: ['Financial Statement', 'Bank Statement', 'GST Filing', 'Annual Report', 'Other'],
    default: 'Other'
  },
  status: {
    type: String,
    enum: ['Uploaded', 'Processing', 'Processed', 'Failed'],
    default: 'Uploaded'
  },
  uploadedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Document', DocumentSchema);
