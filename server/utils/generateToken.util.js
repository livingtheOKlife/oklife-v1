import jwt from 'jsonwebtoken'
/**
 * Generates a JSON Web Token (JWT) containing the user's ID and sets it as
 * a secure, HTTP-only cookie on the provided HTTP response.
 *
 * The token is signed using the `JWT_SECRET` environment variable and expires
 * after 24 hours. The corresponding cookie is configured to expire after the
 * same period and is restricted to same-site requests.
 *
 * In non-development environments, the cookie is marked as `secure`, meaning
 * it will only be transmitted over HTTPS.
 *
 * @param {import('express').Response} res - Express response object used to set the JWT cookie.
 * @param {string} userId - Unique identifier of the user to encode in the JWT payload.
 *
 * @returns {void}
 *
 * @throws {Error} If `process.env.JWT_SECRET` is not configured or JWT signing fails.
 *
 * @example
 * generateToken(res, user._id.toString())
 *
 * @see {@link https://github.com/auth0/node-jsonwebtoken|jsonwebtoken}
 */
const generateToken = (res, userId) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  })
  res.cookie('jwt', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== 'development',
    sameSite: 'strict',
    maxAge: 1 * 24 * 60 * 60 * 1000,
  })
}

export default generateToken
