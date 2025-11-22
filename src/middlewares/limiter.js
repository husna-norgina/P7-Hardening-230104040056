const rateLimit = require('express-rate-limit');

module.exports = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: process.env.RATE_LIMIT || 100,
  message: {
    status: "fail",
    message: "Terlalu banyak request, coba lagi nanti."
  }
});
