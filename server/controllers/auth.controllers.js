import { transport } from '../middleware/email.middleware.js'
import User from '../models/user.model.js'
import generateToken from '../utils/generateToken.util.js'
import { VERIFY_EMAIL_TEMPLATE } from '../utils/templates/verifyEmail.template.js'
import { FORGOT_PASSWORD_TEMPLATE } from '../utils/templates/forgotPassword.template.js'
import crypto from 'crypto'

const CLIENT_URL = process.env.CLIENT_URL
/**
 * Creates a new user account, authenticates the newly registered user,
 * and sends an email verification code to their email address.
 *
 * The verification code is valid for 24 hours. Upon successful account
 * creation, a JWT is generated and stored in an HTTP-only cookie.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the username, email, and password in `req.body`.
 * @param {import('express').Response} res - Express response object used to
 * set the authentication cookie and return the newly created user.
 *
 * @returns {Promise<void>} Resolves after the account creation response
 * has been sent.
 *
 * @throws {Error} If a required field is missing, the username or email is
 * already registered, account creation fails, or JWT generation fails.
 *
 * @example
 * POST /create-account
 * Request body:
 * {
 *   "username": "johndoe",
 *   "email": "john@example.com",
 *   "password": "securePassword123"
 * }
 */
export const createAccount = async (req, res) => {
  const { username, email, password } = req.body
  const token = Math.floor(100000 + Math.random() * 900000).toString()
  try {
    if (!username || !email || !password) {
      res.status(400)
      throw new Error('All fields are required')
    }
    if (await User.findOne({ username })) {
      res.status(409)
      throw new Error('This username is already in use, please try another...')
    }
    if (await User.findOne({ email })) {
      res.status(409)
      throw new Error('This email is already in use, try signing in instead...')
    }
    const user = await User.create({
      username,
      email,
      password,
      verificationToken: token,
      verificationExpiry: Date.now() + 24 * 60 * 60 * 1000,
    })
    if (user) {
      generateToken(res, user._id)
      transport
        .sendMail({
          from: {
            address: 'accounts@oklife.com',
            name: 'OKlife',
          },
          to: email,
          subject: `Welcome, ${username}!`,
          text: VERIFY_EMAIL_TEMPLATE.replace('{verificationCode}', token),
          category: 'Email Verification',
        })
        .then(console.log, console.error)
      res.status(201).json({
        success: true,
        message: 'Account created successfully',
        user: {
          ...user._doc,
          password: undefined,
        },
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}
/**
 * Signs the current user out by clearing the JWT authentication cookie.
 *
 * @async
 * @param {import('express').Request} req - Express request object.
 * @param {import('express').Response} res - Express response object used to
 * clear the authentication cookie and return the logout response.
 *
 * @returns {Promise<void>} Resolves after the logout response has been sent.
 *
 * @throws {Error} If clearing the authentication cookie or sending the
 * response fails.
 *
 * @example
 * POST /sign-out
 * await signOut(req, res)
 */
export const signOut = async (req, res) => {
  try {
    res.cookie('jwt', '', {
      httpOnly: true,
      expires: new Date(0),
    })
    res.status(201).json({ message: 'User logged out' })
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}
/**
 * Authenticates a user using their email address and password.
 *
 * When authentication succeeds, the user's account information is returned
 * without the password. Authentication credentials are validated against the
 * stored user's password hash.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the user's email and password in `req.body`.
 * @param {import('express').Response} res - Express response object used to
 * return the authentication result.
 *
 * @returns {Promise<void>} Resolves after the authentication response
 * has been sent.
 *
 * @throws {Error} If the email or password is missing, the credentials are
 * invalid, or an error occurs while authenticating the user.
 *
 * @example
 * POST /sign-in
 * Request body:
 * {
 *   "email": "john@example.com",
 *   "password": "securePassword123"
 * }
 */
export const signIn = async (req, res) => {
  const { email, password } = req.body
  try {
    if (!email || !password) {
      res.status(400)
      throw new Error('All fields are required')
    }
    const user = await User.findOne({ email })
    if (user && (await user.matchPassword(password))) {
      res.status(200).json({
        success: true,
        message: 'User logged in successfully',
        user: {
          ...user._doc,
          password: undefined,
        },
      })
    } else {
      res.status(401)
      throw new Error('Invalid email or password')
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}
/**
 * Verifies a user's email address using a verification code.
 *
 * The supplied verification code must match the code stored for the user
 * and must not have expired. On successful verification, the user's email
 * verification status is updated and the verification credentials are
 * removed.
 *
 * A confirmation email is also sent after successful verification.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the user's email address and verification code in `req.body`.
 * @param {import('express').Response} res - Express response object used to
 * return the verification result.
 *
 * @returns {Promise<void>} Resolves after the verification response
 * has been sent.
 *
 * @throws {Error} If the user cannot be found, the verification code is
 * invalid or expired, or updating the user's verification status fails.
 *
 * @example
 * POST /verify-email
 * Request body:
 * {
 *   "email": "john@example.com",
 *   "token": "123456"
 * }
 */
export const verifyEmail = async (req, res) => {
  const { email, token } = req.body
  try {
    const user = await User.findOne({ email })
    if (!user) {
      res.status(400)
      throw new Error('Invalid account credentials')
    } else if (user.verificationToken !== token) {
      res.status(400)
      throw new Error('Invalid or expired verification code')
    } else if (
      !user.verificationExpiry ||
      user.verificationExpiry < Date.now()
    ) {
      res.status(400)
      throw new Error('Verification code has expired')
    } else {
      user.isEmailVerified = true
      user.verificationToken = undefined
      user.verificationExpiry = undefined
      await user.save()
      transport
        .sendMail({
          from: {
            address: 'accounts@oklife.com',
            name: 'OKlife',
          },
          to: email,
          subject: `Thank you, ${user.username}!`,
          text: 'Thank you for joining the OKlife!',
          category: 'Email Verification',
        })
        .then(console.log, console.error)
      res.status(200).json({
        success: true,
        message: 'Email successfully verified',
        user: {
          ...user._doc,
          password: undefined,
        },
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}
/**
 * Generates and sends a new email verification code to an unverified user.
 *
 * The new verification code replaces any existing code and remains valid
 * for 24 hours. Verified accounts cannot request another verification code.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the user's email address in `req.body`.
 * @param {import('express').Response} res - Express response object used to
 * return the result of the resend operation.
 *
 * @returns {Promise<void>} Resolves after the response has been sent.
 *
 * @throws {Error} If the user cannot be found, the user's email is already
 * verified, or generating/saving the new verification code fails.
 *
 * @example
 * POST /resend-verification-email
 * Request body:
 * {
 *   "email": "john@example.com"
 * }
 */
export const resendVerificationEmail = async (req, res) => {
  const { email } = req.body
  const token = Math.floor(100000 + Math.random() * 900000).toString()
  try {
    const user = await User.findOne({ email })
    if (!user) {
      res.status(400)
      throw new Error('User not found')
    } else if (user.isEmailVerified === true) {
      res.status(409)
      throw new Error(`${user.username} is already a verified account`)
    } else {
      user.verificationToken = token
      user.verificationExpiry = Date.now() + 24 * 60 * 60 * 1000
      await user.save()
      transport
        .sendMail({
          from: {
            address: 'accounts@oklife.com',
            name: 'OKlife',
          },
          to: email,
          subject: `Here is your new code, ${user.username}!`,
          text: VERIFY_EMAIL_TEMPLATE.replace('{verificationCode}', token),
          category: 'Email Verification',
        })
        .then(console.log, console.error)
      res.status(200).json({
        success: true,
        message: 'Verification token sent successfully',
        user: {
          ...user._doc,
          password: undefined,
        },
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}
/**
 * Initiates the password-reset process for a user.
 *
 * Generates a cryptographically secure password-reset token, stores the
 * token and its one-hour expiration time on the user's account, and sends
 * a password-reset link to the user's email address.
 *
 * The reset link is constructed using `CLIENT_URL` and the generated token.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the user's email address in `req.body`.
 * @param {import('express').Response} res - Express response object used to
 * return the result of the password-reset request.
 *
 * @returns {Promise<void>} Resolves after the password-reset response
 * has been sent.
 *
 * @throws {Error} If the user cannot be found or the reset token cannot
 * be generated, stored, or emailed.
 *
 * @example
 * POST /forgot-password
 * Request body:
 * {
 *   "email": "john@example.com"
 * }
 */
export const forgotPassword = async (req, res) => {
  const { email } = req.body
  try {
    const user = await User.findOne({ email })
    if (!user) {
      res.status(400)
      throw new Error('User not found')
    } else {
      const resetToken = crypto.randomBytes(20).toString('hex')
      const resetExpiry = Date.now() + 1 * 60 * 60 * 1000
      user.resetToken = resetToken
      user.resetExpiry = resetExpiry
      await user.save()
      transport
        .sendMail({
          from: {
            address: 'accounts@oklife.com',
            name: 'OKlife',
          },
          to: email,
          subject: 'Reset your password',
          html: FORGOT_PASSWORD_TEMPLATE.replace(
            '{resetURL}',
            `${CLIENT_URL}/reset-password/${resetToken}`,
          ),
          category: 'Password Reset',
        })
        .then(console.log, console.error)
      res.status(200).json({
        success: true,
        message: 'A password reset link has been sent to your email',
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}
/**
 * Resets a user's password using a valid password-reset token.
 *
 * The reset token must match the token stored for the user and must not
 * have expired. After the password is successfully changed, the reset
 * credentials are removed, the user is authenticated with a new JWT,
 * and a password-reset confirmation email is sent.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the password-reset token in `req.params.token` and the new password in
 * `req.body.password`.
 * @param {import('express').Response} res - Express response object used to
 * set the new authentication cookie and return the reset result.
 *
 * @returns {Promise<void>} Resolves after the password-reset response
 * has been sent.
 *
 * @throws {Error} If the user cannot be found, the reset token is invalid
 * or expired, or the password cannot be updated.
 *
 * @example
 * POST /reset-password/:token
 * Request body:
 * {
 *   "password": "newSecurePassword123"
 * }
 */
export const resetPassword = async (req, res) => {
  const { token } = req.params
  const { password } = req.body
  try {
    const user = await User.findOne({ resetToken: token })
    if (!user) {
      res.status(400)
      throw new Error('Invalid account credentials')
    } else if (user.resetToken !== token) {
      res.status(400)
      throw new Error('Invalid or expired reset token')
    } else if (!user.resetExpiry || user.resetExpiry < Date.now()) {
      res.status(400)
      throw new Error('Reset token has expired')
    } else {
      user.password = password
      user.resetToken = undefined
      user.resetExpiry = undefined
      await user.save()
      generateToken(res, user._id)
      transport.sendMail({
        from: {
          address: 'accounts@oklife.com',
          name: 'OKlife',
        },
        to: user.email,
        subject: 'Password reset successful',
        html: `
          <span>Your password was reset successfully</span>
        `,
      })
      res.status(200).json({
        success: true,
        message: 'Password reset successful',
        user: {
          ...user._doc,
          password: undefined,
        },
      })
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}
/**
 * Updates the password for an existing user after validating their
 * current password.
 *
 * When the current password is correct, the user's password is replaced
 * with the new password, a fresh JWT is generated, and a confirmation
 * email is sent.
 *
 * @async
 * @param {import('express').Request} req - Express request object containing
 * the user's email, current password, and new password in `req.body`.
 * @param {import('express').Response} res - Express response object used to
 * set the refreshed authentication cookie and return the update result.
 *
 * @returns {Promise<void>} Resolves after the password-update response
 * has been sent.
 *
 * @throws {Error} If the current password is incorrect, the user cannot be
 * found, or updating the password fails.
 *
 * @example
 * POST /update-password
 * Request body:
 * {
 *   "email": "john@example.com",
 *   "currentPassword": "oldPassword123",
 *   "newPassword": "newPassword456"
 * }
 */
export const updatePassword = async (req, res) => {
  const { email, currentPassword, newPassword } = req.body
  try {
    const user = await User.findOne({ email })
    if (user && (await user.matchPassword(currentPassword))) {
      user.password = newPassword
      user.save()
      generateToken(res, user._id)
      transport.sendMail({
        from: {
          address: 'accounts@oklife.com',
          name: 'OKlife',
        },
        to: user.email,
        subject: 'Your password has been changed',
        html: `
          <span>Your password has been changed</span>
        `,
      })
      res.status(200).json({
        success: true,
        message: 'Password update successful',
        user: {
          ...user._doc,
          password: undefined,
        },
      })
    } else {
      res.status(401)
      throw new Error('Incorrect password, please try again...')
    }
  } catch (error) {
    res.status(400)
    throw new Error(error)
  }
}
