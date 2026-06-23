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

const priorityMap = {
  Placement: 100,
  Result: 70,
  Event: 40
};

const result = notifications
  .filter(item => !item.read)
  .sort((a, b) => {
    const priorityDiff =
      priorityMap[b.type] - priorityMap[a.type];

    if (priorityDiff !== 0) {
      return priorityDiff;
    }

    return new Date(b.timestamp) - new Date(a.timestamp);
  })
  .slice(0, 10);

console.log("Top Unread Notifications\n");

result.forEach((item, index) => {
  console.log(
    `${index + 1}. ${item.type} - ${item.message}`
  );
});