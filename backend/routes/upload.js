const express = require('express');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Placeholder controller functions - will implement later
const uploadImage = (req, res) => {
  res.json({ message: 'Upload image - TODO' });
};

const uploadDocument = (req, res) => {
  res.json({ message: 'Upload document - TODO' });
};

const deleteFile = (req, res) => {
  res.json({ message: 'Delete file - TODO' });
};

// All upload routes require authentication
router.use(authenticate);

// Upload routes
router.post('/image', uploadImage);
router.post('/document', uploadDocument);
router.delete('/:fileId', deleteFile);

module.exports = router;
