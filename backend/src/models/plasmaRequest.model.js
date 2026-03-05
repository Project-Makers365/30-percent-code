const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const { REQUEST_STATUS } = require('../constants');

const PlasmaRequest = sequelize.define('plasma_request', {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
  },
  donorId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
  },
  bloodGroup: {
    type: DataTypes.STRING(5),
    allowNull: true,
  },
  message: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM(
      REQUEST_STATUS.PENDING,
      REQUEST_STATUS.ACCEPTED,
      REQUEST_STATUS.REJECTED,
      REQUEST_STATUS.FULFILLED,
      REQUEST_STATUS.CANCELLED,
    ),
    allowNull: false,
    defaultValue: REQUEST_STATUS.PENDING,
  },
});

module.exports = PlasmaRequest;
