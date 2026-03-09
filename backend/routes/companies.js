const express = require('express');
const { getCompanies, getCompany, createCompany, updateCompany } = require('../controllers/companyController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(protect);

router
  .route('/')
  .get(getCompanies)
  .post(authorize('Loan Officer', 'Credit Manager', 'Credit Committee'), createCompany);

router
  .route('/:id')
  .get(getCompany)
  .put(authorize('Loan Officer', 'Credit Manager'), updateCompany);

module.exports = router;
