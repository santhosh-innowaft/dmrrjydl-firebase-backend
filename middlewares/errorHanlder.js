export const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // Handle multer errors
  if (err.name === 'MulterError') {
    if (err.code === 'LIMIT_FILE_SIZE') {
      statusCode = 400;
      message = 'File size too large. Maximum size is 10MB';
    } else {
      statusCode = 400;
      message = err.message;
    }
  }

  res.status(statusCode).json({
    success: false,
    message: message,
  });
};
