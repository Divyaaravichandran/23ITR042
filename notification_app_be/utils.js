function getPriority(type) {
  if (type === "Placement") return 3;
  if (type === "Result") return 2;
  if (type === "Event") return 1;
  return 0;
}

function getTopNotifications(notifications) {
  return notifications
    .sort((a, b) => {
      const priorityDiff = getPriority(b.Type) - getPriority(a.Type);

      if (priorityDiff !== 0) return priorityDiff;

      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, 10);
}

module.exports = { getTopNotifications };