const express = require('express');
const authRoutes = require('./auth.routes');
const notificationRoutes = require('./notification.routes');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Plasma Connect API',
  });
});

router.use('/auth', authRoutes);
router.use('/notifications', notificationRoutes);

module.exports = router;
