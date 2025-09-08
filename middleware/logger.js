module.exports = function logger(req, res, next) {
  const logEntry = {
    method: req.method,
    url: req.originalUrl,
    timestamp: new Date().toISOString(),
  };
  console.log(JSON.stringify(logEntry));  // ✅ Only custom logging
  next();
};
