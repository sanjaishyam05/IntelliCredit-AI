const Document = require('../models/Document');
const Company = require('../models/Company');

// @desc    Upload document
// @route   POST /api/v1/documents
// @access  Private (Loan Officer)
exports.uploadDocument = async (req, res) => {
  try {
    const { companyId, docType } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a file' });
    }

    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({ success: false, message: 'Company not found' });
    }

    const document = await Document.create({
      company: companyId,
      filename: req.file.filename,
      originalName: req.file.originalname,
      path: req.file.path,
      mimetype: req.file.mimetype,
      size: req.file.size,
      docType: docType || 'Other',
      status: 'Uploaded',
      uploadedBy: req.user._id
    });

    res.status(201).json({ success: true, data: document });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get all documents for a company
// @route   GET /api/v1/documents/:companyId
// @access  Private
exports.getDocumentsForCompany = async (req, res) => {
  try {
    const documents = await Document.find({ company: req.params.companyId });
    res.status(200).json({ success: true, count: documents.length, data: documents });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
