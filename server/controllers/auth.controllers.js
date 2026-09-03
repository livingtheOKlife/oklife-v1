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
    res.status(200).json({ message: 'User logged out' })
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
