export function errorHandler(err, req, res, next) {
  console.error('[Error]', err.message);

  if (err.name === 'MulterError') {
    return res.status(400).json({ error: `File upload error: ${err.message}` });
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: err.message });
  }

  if (err.code === 11000) {
    return res.status(409).json({ error: 'A record with this unique identifier already exists.' });
  }

  const status = err.statusCode || 500;
  return res.status(status).json({
    error:
      status >= 500 && process.env.NODE_ENV === 'production'
        ? 'Internal server error'
        : err.message || 'Request failed',
  });
}
