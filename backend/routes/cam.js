const express = require('express');
const { generateCAM, getCAMByCompanyId } = require('../controllers/camController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router
  .route('/generate')
  .post(authorize('Credit Manager', 'Risk Analyst'), generateCAM);

router
  .route('/:companyId')
  .get(getCAMByCompanyId);

module.exports = router;
