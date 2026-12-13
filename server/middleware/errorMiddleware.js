
const errorMiddleware = (err, req, res, next) => {
  console.error(err.stack || err.message);

  let statusCode = 500;
  let message = "Internal Server Error";

  // Mongoose validation errors
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((item) => item.message)
      .join(", ");
  }

  // Invalid MongoDB ObjectId
  else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource ID";
  }

  // Duplicate MongoDB fields (for example, email)
  else if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue || {})[0];
    message = field
      ? `${field} already exists`
      : "Duplicate value";
  }

  // Explicit HTTP errors
  else if (
    Number.isInteger(err.statusCode) &&
    [400, 401, 403, 404, 409].includes(err.statusCode)
  ) {
    statusCode = err.statusCode;
    message = err.message || "Request failed";
  }

  res.status(statusCode).json({
    success: false,
    message
  });
};

module.exports = errorMiddleware;
