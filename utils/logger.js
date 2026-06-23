function logger(
  stack,
  level,
  packageName,
  message
) {
  const logEntry = {
    timestamp:
      new Date().toISOString(),
    stack,
    level,
    package: packageName,
    message
  };

  console.log(
    JSON.stringify(logEntry, null, 2)
  );
}

module.exports = logger;