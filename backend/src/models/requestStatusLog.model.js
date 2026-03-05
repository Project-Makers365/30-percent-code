const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const { REQUEST_STATUS } = require('../constants');

const RequestStatusLog = sequelize.define('request_status_log', {
  id: {
    type: DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey: true,
  },
  requestId: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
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
  },
  note: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
  changedBy: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
  },
});

module.exports = RequestStatusLog;
