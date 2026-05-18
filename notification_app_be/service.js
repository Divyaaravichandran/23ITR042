const axios = require("axios");
const Log = require("../logging_middleware/logger");

async function fetchNotifications() {
  try {
    Log("backend", "info", "service", "Fetching notifications");

    const res = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications"
    );

    return res.data.notifications;

  } catch (err) {
    Log("backend", "error", "service", "Failed to fetch notifications");
    throw err;
  }
}

module.exports = { fetchNotifications };