const Company = require('../models/Company');

// @desc    Get all companies
// @route   GET /api/v1/companies
// @access  Private
exports.getCompanies = async (req, res) => {
  try {
    const companies = await Company.find().populate('createdBy', 'name email role');
    res.status(200).json({ success: true, count: companies.length, data: companies });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Get single company
// @route   GET /api/v1/companies/:id
// @access  Private
exports.getCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id).populate('createdBy', 'name email role');
    if (!company) {
      return res.status(404).json({ success: false, message: `Company not found with id ${req.params.id}` });
    }
    res.status(200).json({ success: true, data: company });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Create new company
// @route   POST /api/v1/companies
// @access  Private (Loan Officer, Admin)
exports.createCompany = async (req, res) => {
  try {
    // Add user to req.body
    req.body.createdBy = req.user.id;

    const company = await Company.create(req.body);

    res.status(201).json({ success: true, data: company });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc    Update company defaults internally
// @route   PUT /api/v1/companies/:id
// @access  Private
exports.updateCompany = async (req, res) => {
    try {
        let company = await Company.findById(req.params.id);
        if (!company) {
            return res.status(404).json({ success: false, message: `Company not found with id ${req.params.id}` });
        }
        company = await Company.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        res.status(200).json({ success: true, data: company });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
}
