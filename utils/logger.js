function logger(stack, level, packageName, message) {
  const timestamp = new Date().toISOString();

  const logEntry = {
    timestamp,
    stack,
    level,
    package: packageName,
    message,
  };

  console.log(JSON.stringify(logEntry, null, 2));
}

module.exports = logger;