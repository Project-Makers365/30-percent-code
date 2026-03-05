const { Notification } = require('../models');

async function createNotification({ userId, type, title, message, metadata = null }) {
  return Notification.create({ userId, type, title, message, metadata });
}

module.exports = {
  createNotification,
};
