const notifications = [
  {
    id: 1,
    type: "Placement",
    message: "Company Hiring",
    timestamp: "2026-04-22T17:51:18",
    read: false
  },
  {
    id: 2,
    type: "Result",
    message: "Mid Exam Results",
    timestamp: "2026-04-22T17:50:54",
    read: false
  },
  {
    id: 3,
    type: "Event",
    message: "Tech Fest",
    timestamp: "2026-04-22T17:50:06",
    read: false
  }
];

function getPriority(type) {
  if (type === "Placement") return 100;
  if (type === "Result") return 70;
  return 40;
}

const unreadNotifications = notifications.filter(
  notification => notification.read === false
);

unreadNotifications.sort((a, b) => {
  const priorityDiff =
    getPriority(b.type) - getPriority(a.type);

  if (priorityDiff !== 0) {
    return priorityDiff;
  }

  return new Date(b.timestamp) - new Date(a.timestamp);
});

console.log("Top Unread Notifications\n");

unreadNotifications.forEach((notification, index) => {
  console.log(
    `${index + 1}. ${notification.type} - ${notification.message}`
  );
});