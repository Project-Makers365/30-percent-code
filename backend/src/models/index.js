const sequelize = require('../config/database');
const User = require('./user.model');
const DonorProfile = require('./donorProfile.model');
const Notification = require('./notification.model');

User.hasOne(DonorProfile, { foreignKey: 'userId', as: 'donorProfile', onDelete: 'CASCADE' });
DonorProfile.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(Notification, { foreignKey: 'userId', as: 'notifications', onDelete: 'CASCADE' });
Notification.belongsTo(User, { foreignKey: 'userId', as: 'recipient' });

module.exports = {
  sequelize,
  User,
  DonorProfile,
  Notification,
};
