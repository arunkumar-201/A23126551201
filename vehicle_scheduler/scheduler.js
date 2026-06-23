// 0/1 Knapsack based task selection
// Maximizes impact within available mechanic hours

function knapsack(tasks, capacity) {
  const n = tasks.length;

  const dp = Array(n + 1)
    .fill(null)
    .map(() => Array(capacity + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const currentTask = tasks[i - 1];

    for (let hours = 0; hours <= capacity; hours++) {
      if (currentTask.Duration <= hours) {
        dp[i][hours] = Math.max(
          currentTask.Impact +
            dp[i - 1][hours - currentTask.Duration],
          dp[i - 1][hours]
        );
      } else {
        dp[i][hours] = dp[i - 1][hours];
      }
    }
  }

  const selectedTasks = [];
  let remainingHours = capacity;

  for (let i = n; i > 0; i--) {
    if (dp[i][remainingHours] !== dp[i - 1][remainingHours]) {
      selectedTasks.push(tasks[i - 1]);
      remainingHours -= tasks[i - 1].Duration;
    }
  }

  return {
    maxImpact: dp[n][capacity],
    selectedTasks: selectedTasks.reverse()
  };
}

module.exports = knapsack;