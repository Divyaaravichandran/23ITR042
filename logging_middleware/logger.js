const axios = require("axios");

const LOG_API = "http://20.244.56.144/evaluation-service/logs"; 

async function Log(stack, level, pkg, message) {
  try {
    await axios.post(LOG_API, {
      stack,
      level,
      package: pkg,
      message
    });
  } catch (err) {
    console.error("Logging failed");
  }
}

module.exports = Log;