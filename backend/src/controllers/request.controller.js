const { Op } = require('sequelize');
const asyncHandler = require('../utils/asyncHandler');
const HttpError = require('../utils/httpError');
const { ROLES, REQUEST_STATUS } = require('../constants');
const {
  User,
  DonorProfile,
  PlasmaRequest,
  RequestStatusLog,
} = require('../models');
const { createNotification } = require('../services/notification.service');

const donorSelectAttributes = ['id', 'name', 'email', 'phone', 'bloodGroup', 'address'];

const getAvailableDonors = asyncHandler(async (req, res) => {
  const where = {
    role: ROLES.DONOR,
    isBlocked: false,
  };

  const bloodGroup = String(req.query.bloodGroup || '').trim();
  if (bloodGroup) {
    where.bloodGroup = bloodGroup;
  }

  const donors = await User.findAll({
    where,
    attributes: donorSelectAttributes,
    include: [{
      model: DonorProfile,
      as: 'donorProfile',
      where: { isAvailable: true },
      required: true,
      attributes: ['isAvailable', 'lastDonationDate', 'totalDonations'],
    }],
    order: [['name', 'ASC']],
  });

  res.json({ count: donors.length, donors });
});

const createRequest = asyncHandler(async (req, res) => {
  const { donorId, bloodGroup, message } = req.body;

  if (!donorId) {
    throw new HttpError(400, 'donorId is required');
  }

  const donor = await User.findOne({
    where: { id: donorId, role: ROLES.DONOR, isBlocked: false },
    include: [{ model: DonorProfile, as: 'donorProfile', required: false }],
  });

  if (!donor) {
    throw new HttpError(404, 'Donor not found');
  }

  if (!donor.donorProfile || !donor.donorProfile.isAvailable) {
    throw new HttpError(400, 'Selected donor is currently unavailable');
  }

  const existingPending = await PlasmaRequest.findOne({
    where: {
      userId: req.user.id,
      donorId,
      status: REQUEST_STATUS.PENDING,
    },
  });

  if (existingPending) {
    throw new HttpError(409, 'You already have a pending request for this donor');
  }

  const request = await PlasmaRequest.create({
    userId: req.user.id,
    donorId,
    bloodGroup: bloodGroup || req.user.bloodGroup || donor.bloodGroup || null,
    message: message || null,
    status: REQUEST_STATUS.PENDING,
  });

  await RequestStatusLog.create({
    requestId: request.id,
    status: REQUEST_STATUS.PENDING,
    note: 'Request created by user',
    changedBy: req.user.id,
  });

  await createNotification({
    userId: donorId,
    type: 'REQUEST_CREATED',
    title: 'New plasma request',
    message: `${req.user.name} sent you a request`,
    metadata: { requestId: request.id, fromUserId: req.user.id },
  });

  res.status(201).json({ message: 'Request sent to donor', request });
});

const getMyRequestsAsUser = asyncHandler(async (req, res) => {
  const requests = await PlasmaRequest.findAll({
    where: { userId: req.user.id },
    include: [{ model: User, as: 'donor', attributes: donorSelectAttributes }],
    order: [['createdAt', 'DESC']],
  });

  res.json({ count: requests.length, requests });
});

const getMyRequestsAsDonor = asyncHandler(async (req, res) => {
  const requests = await PlasmaRequest.findAll({
    where: { donorId: req.user.id },
    include: [{
      model: User,
      as: 'requester',
      attributes: ['id', 'name', 'email', 'phone', 'bloodGroup', 'address'],
    }],
    order: [
      ['status', 'ASC'],
      ['createdAt', 'DESC'],
    ],
  });

  res.json({ count: requests.length, requests });
});

const updateRequestStatusAsDonor = asyncHandler(async (req, res) => {
  const { status, note } = req.body;

  if (![REQUEST_STATUS.ACCEPTED, REQUEST_STATUS.REJECTED].includes(status)) {
    throw new HttpError(400, `status must be ${REQUEST_STATUS.ACCEPTED} or ${REQUEST_STATUS.REJECTED}`);
  }

  const request = await PlasmaRequest.findOne({
    where: {
      id: req.params.id,
      donorId: req.user.id,
    },
  });

  if (!request) {
    throw new HttpError(404, 'Request not found');
  }

  if (request.status !== REQUEST_STATUS.PENDING) {
    throw new HttpError(400, 'Only pending requests can be updated');
  }

  request.status = status;
  await request.save();

  await RequestStatusLog.create({
    requestId: request.id,
    status,
    note: note || `Updated by donor to ${status}`,
    changedBy: req.user.id,
  });

  await createNotification({
    userId: request.userId,
    type: 'REQUEST_STATUS_UPDATED',
    title: `Request ${status.toLowerCase()}`,
    message: `${req.user.name} ${status.toLowerCase()} your plasma request`,
    metadata: { requestId: request.id, donorId: req.user.id, status },
  });

  res.json({ message: `Request ${status.toLowerCase()} successfully`, request });
});

const getAllRequestsAsAdmin = asyncHandler(async (_req, res) => {
  const requests = await PlasmaRequest.findAll({
    include: [
      { model: User, as: 'requester', attributes: ['id', 'name', 'email', 'phone', 'bloodGroup'] },
      { model: User, as: 'donor', attributes: ['id', 'name', 'email', 'phone', 'bloodGroup'] },
      {
        model: RequestStatusLog,
        as: 'statusLogs',
        include: [{ model: User, as: 'changedByUser', attributes: ['id', 'name', 'role'] }],
      },
    ],
    where: {
      status: {
        [Op.in]: [REQUEST_STATUS.PENDING, REQUEST_STATUS.ACCEPTED, REQUEST_STATUS.REJECTED],
      },
    },
    order: [
      ['createdAt', 'DESC'],
      [{ model: RequestStatusLog, as: 'statusLogs' }, 'createdAt', 'DESC'],
    ],
  });

  res.json({ count: requests.length, requests });
});

module.exports = {
  getAvailableDonors,
  createRequest,
  getMyRequestsAsUser,
  getMyRequestsAsDonor,
  updateRequestStatusAsDonor,
  getAllRequestsAsAdmin,
};
