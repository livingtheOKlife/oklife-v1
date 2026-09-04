import { transport } from '../middleware/email.middleware.js'
import User from '../models/user.model.js'
import generateToken from '../utils/generateToken.util.js'
import { VERIFY_EMAIL_TEMPLATE } from '../utils/templates/verifyEmail.template.js'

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
