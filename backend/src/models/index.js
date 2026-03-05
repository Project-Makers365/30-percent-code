const sequelize = require('../config/database');
const User = require('./user.model');
const DonorProfile = require('./donorProfile.model');
const Notification = require('./notification.model');
const PlasmaRequest = require('./plasmaRequest.model');
const RequestStatusLog = require('./requestStatusLog.model');

User.hasOne(DonorProfile, { foreignKey: 'userId', as: 'donorProfile', onDelete: 'CASCADE' });
DonorProfile.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(Notification, { foreignKey: 'userId', as: 'notifications', onDelete: 'CASCADE' });
Notification.belongsTo(User, { foreignKey: 'userId', as: 'recipient' });

User.hasMany(PlasmaRequest, { foreignKey: 'userId', as: 'sentRequests', onDelete: 'CASCADE' });
User.hasMany(PlasmaRequest, { foreignKey: 'donorId', as: 'receivedRequests', onDelete: 'CASCADE' });
PlasmaRequest.belongsTo(User, { foreignKey: 'userId', as: 'requester' });
PlasmaRequest.belongsTo(User, { foreignKey: 'donorId', as: 'donor' });

PlasmaRequest.hasMany(RequestStatusLog, { foreignKey: 'requestId', as: 'statusLogs', onDelete: 'CASCADE' });
RequestStatusLog.belongsTo(PlasmaRequest, { foreignKey: 'requestId', as: 'request' });
RequestStatusLog.belongsTo(User, { foreignKey: 'changedBy', as: 'changedByUser' });

module.exports = {
  sequelize,
  User,
  DonorProfile,
  Notification,
  PlasmaRequest,
  RequestStatusLog,
};
