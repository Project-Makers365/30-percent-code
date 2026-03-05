const express = require('express');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');
const { ROLES } = require('../constants');
const {
  getAvailableDonors,
  createRequest,
  getMyRequestsAsUser,
  getMyRequestsAsDonor,
  updateRequestStatusAsDonor,
  getAllRequestsAsAdmin,
} = require('../controllers/request.controller');

const router = express.Router();

router.use(authenticate);

router.get('/admin', authorize(ROLES.ADMIN), getAllRequestsAsAdmin);

router.get('/user/donors', authorize(ROLES.USER), getAvailableDonors);
router.get('/user', authorize(ROLES.USER), getMyRequestsAsUser);
router.post('/user', authorize(ROLES.USER), createRequest);

router.get('/donor', authorize(ROLES.DONOR), getMyRequestsAsDonor);
router.patch('/donor/:id/status', authorize(ROLES.DONOR), updateRequestStatusAsDonor);

module.exports = router;
