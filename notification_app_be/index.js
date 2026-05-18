const { fetchNotifications } = require("./service");
const { getTopNotifications } = require("./utils");
const Log = require("../logging_middleware/logger");

async function main() {
  try {
    const data = await fetchNotifications();

    const top10 = getTopNotifications(data);

    console.log("Top Notifications:");
    console.log(top10);

    Log("backend", "info", "controller", "Top notifications calculated");

  } catch (err) {
    Log("backend", "error", "controller", "Error in main function");
  }
}

main();