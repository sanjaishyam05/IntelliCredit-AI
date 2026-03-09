const express = require('express');
const { runAnalysis, getAnalysisByCompanyId } = require('../controllers/analysisController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router
  .route('/run')
  .post(authorize('Risk Analyst', 'Credit Manager'), runAnalysis);

router
  .route('/:companyId')
  .get(getAnalysisByCompanyId);

module.exports = router;
