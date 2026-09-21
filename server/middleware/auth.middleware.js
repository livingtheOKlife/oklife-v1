import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET
/**
 * Express middleware that authenticates a request using a JWT stored in a
 * cookie.
 *
 * The middleware reads the `jwt` cookie from the incoming request, verifies
 * the token using the configured JWT secret, and attaches the authenticated
 * user's ID to `req.userId`.
 *
 * Requests without a token or with an invalid token are rejected with a
 * `401 Unauthorized` response. Unexpected errors during token verification
 * result in a `500 Internal Server Error` response.
 *
 * On successful authentication, the middleware calls `next()` so that the
 * request can continue to the protected route or middleware.
 *
 * @param {import('express').Request & { userId?: string }} req - The incoming
 *   HTTP request. The authenticated user's ID is added to `req.userId` when
 *   verification succeeds.
 * @param {import('express').Response} res - The HTTP response object.
 * @param {import('express').NextFunction} next - Function used to pass control
 *   to the next middleware or route handler.
 * @returns {void}
 */
const verifyToken = (req, res, next) => {
  const token = req.cookies.jwt
  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: 'Unauthorized - no token provided' })
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    if (!decoded) {
      return res
        .status(401)
        .json({ success: false, message: 'Unauthorized - invalid token' })
    }
    req.userId = decoded.userId
    next()
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Server Error' })
  }
}

export default verifyToken
