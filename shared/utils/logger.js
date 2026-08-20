function createLogger(service) {
  return {
    info: (msg, meta = {}) =>
      console.log(JSON.stringify({ level: 'info', service, msg, ...meta })),
    error: (msg, meta = {}) =>
      console.error(JSON.stringify({ level: 'error', service, msg, ...meta }))
  };
}

module.exports = { createLogger };
