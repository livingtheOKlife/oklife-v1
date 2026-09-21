/**
 * Creates a not-found error for requests that do not match any registered
 * application route.
 *
 * This middleware is intended to be registered after all application routes.
 * It sets the response status to `404` and forwards the generated error to
 * the application's error-handling middleware.
 *
 * @param {import('express').Request} req - The incoming HTTP request.
 * @param {import('express').Response} res - The HTTP response object.
 * @param {import('express').NextFunction} next - Function used to pass the
 *   generated error to the next middleware.
 * @returns {void}
 */
const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`)
  res.status(404)
  next(error)
}
/**
 * Handles errors raised throughout the Express application.
 *
 * Determines an appropriate HTTP status code and response message, including
 * special handling for invalid MongoDB ObjectIds. In non-production
 * environments, the error stack trace is included in the response to aid
 * debugging. In production, the stack trace is omitted from the response.
 *
 * Invalid Mongoose ObjectId cast errors are converted to `404 Not Found`
 * responses rather than exposing the underlying database error.
 *
 * @param {Error & { name?: string, kind?: string }} err - Error passed through
 *   the Express middleware chain. Mongoose cast errors may include a `kind`
 *   property identifying the failed value type.
 * @param {import('express').Request} req - The incoming HTTP request.
 * @param {import('express').Response} res - The HTTP response object.
 * @param {import('express').NextFunction} next - Express middleware continuation
 *   function. It is required by Express's error-middleware signature but is
 *   not used by this implementation.
 * @returns {void}
 */
const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode
  let message = err.message
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 404
    message = 'Resource not found'
  }
  res.status(statusCode).json({
    message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  })
}

export { notFound, errorHandler }
