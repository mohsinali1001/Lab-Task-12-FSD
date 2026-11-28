/**
 * errorMiddleware.js
 *
 * Two Express error-handling functions used as the final middleware in server.js.
 *
 * notFound   – Called by Express when no route matched the request path.
 *              Sets the status to 404 and passes a descriptive Error to the
 *              global handler.
 *
 * errorHandler – The global 4-argument Express error handler.
 *                Formats every unhandled error (including those thrown by
 *                controllers via next(err)) into the standard JSON envelope.
 *                Also catches SyntaxError bodies produced by express.json()
 *                when the client sends malformed JSON, and returns 400.
 */

function notFound(req, res, next) {
  res.status(404);
  next(new Error(`Route not found: ${req.originalUrl}`));
}

function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  // express.json() throws a SyntaxError for malformed request bodies
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON in request body"
    });
  }

  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "An unexpected server error occurred"
  });
}

module.exports = { notFound, errorHandler };
