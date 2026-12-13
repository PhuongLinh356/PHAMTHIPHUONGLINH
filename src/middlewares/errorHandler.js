function route(fn) {
  return (req, res, next) => {
    try {
      fn(req, res, next);
    } catch (e) {
      const status = /UNIQUE constraint failed/.test(e.message)
        ? 409
        : /FOREIGN KEY constraint failed|CHECK constraint failed/.test(e.message)
        ? 400
        : 500;
      res.status(status).json({
        error: status === 500 ? 'Lỗi máy chủ.' : 'Dữ liệu không hợp lệ hoặc đã tồn tại.',
        ...(process.env.NODE_ENV === 'development' && status === 500 ? { details: e.message } : {})
      });
      if (status === 500) {
        console.error('Unhandled Route Error:', e);
      }
    }
  };
}

module.exports = { route };

