const express = require('express');
const multer = require('multer');
const path = require('path');
const { protect, authorize } = require('../middleware/auth');
const { uploadDocument, getDocumentsForCompany } = require('../controllers/documentController');

const router = express.Router();

// Set up storage engine for multer
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(req, file, cb) {
    cb(
      null,
      `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`
    );
  },
});
const upload = multer({ storage });

router.use(protect);

router
  .route('/')
  .post(authorize('Loan Officer'), upload.single('document'), uploadDocument);

router
  .route('/:companyId')
  .get(getDocumentsForCompany);

module.exports = router;
