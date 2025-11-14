const Notification = require('../models/notification');

const createNotification = async (userId, message, type, relatedTask, relatedProject) => {
  try {
    await Notification.create({
      user: userId,
      message,
      type,
      relatedTask,
      relatedProject
    });
  } catch (error) {
    console.error('Notification error:', error.message);
  }
};

module.exports = createNotification;
