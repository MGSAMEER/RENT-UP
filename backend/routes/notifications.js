const express = require('express');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// Placeholder controller functions - will implement later
const getNotifications = (req, res) => {
  res.json({ message: 'Get notifications - TODO' });
};

const markAsRead = (req, res) => {
  res.json({ message: 'Mark notification as read - TODO' });
};

const markAllAsRead = (req, res) => {
  res.json({ message: 'Mark all notifications as read - TODO' });
};

const deleteNotification = (req, res) => {
  res.json({ message: 'Delete notification - TODO' });
};

// All notification routes require authentication
router.use(authenticate);

// Notification routes
router.get('/', getNotifications);
router.patch('/:id/read', markAsRead);
router.patch('/read-all', markAllAsRead);
router.delete('/:id', deleteNotification);

module.exports = router;
