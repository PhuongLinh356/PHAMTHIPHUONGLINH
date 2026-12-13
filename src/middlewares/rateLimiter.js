// Rate Limiter chống spam request, nghẽn mạng và tấn công từ chối dịch vụ (DoS)
const requestCounts = new Map();

function rateLimiter(options = {}) {
  const windowMs = options.windowMs || 60 * 1000; // 1 phút mặc định
  const max = options.max || 120; // Tối đa 120 requests / phút mỗi người dùng/IP
  const message = options.message || '⚠️ Quá nhiều yêu cầu gửi tới hệ thống. Vui lòng chờ vài giây rồi thử lại.';

  // Tự động dọn dẹp bộ nhớ định kỳ
  setInterval(() => {
    const now = Date.now();
    for (const [key, data] of requestCounts.entries()) {
      if (now > data.resetTime) {
        requestCounts.delete(key);
      }
    }
  }, windowMs).unref();

  return (req, res, next) => {
    const key = (req.user && req.user.username) || req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();

    let record = requestCounts.get(key);
    if (!record || now > record.resetTime) {
      record = { count: 1, resetTime: now + windowMs };
      requestCounts.set(key, record);
      return next();
    }

    record.count++;
    if (record.count > max) {
      const waitSeconds = Math.ceil((record.resetTime - now) / 1000);
      res.setHeader('Retry-After', waitSeconds);
      return res.status(429).json({ 
        error: message, 
        retryAfterSeconds: waitSeconds 
      });
    }

    next();
  };
}

module.exports = { rateLimiter };

