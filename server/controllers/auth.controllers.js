import { transport } from '../middleware/email.middleware.js'
import User from '../models/user.model.js'
import generateToken from '../utils/generateToken.util.js'
import { VERIFY_EMAIL_TEMPLATE } from '../utils/templates/verifyEmail.template.js'
import { FORGOT_PASSWORD_TEMPLATE } from '../utils/templates/forgotPassword.template.js'
import crypto from 'crypto'

const CLIENT_URL = process.env.CLIENT_URL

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
      // await sendEmail(
      //   email,
      //   'Success',
      //   VERIFY_EMAIL_TEMPLATE.replace('{verificationCode}', token),
      // )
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
