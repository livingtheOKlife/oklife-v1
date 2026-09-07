import express from 'express'
import {
  createAccount,
  forgotPassword,
  resendVerificationEmail,
  resetPassword,
  signIn,
  signOut,
  updatePassword,
  verifyEmail,
} from '../controllers/auth.controllers.js'

const router = express.Router()

router.post('/create-account', createAccount)
router.post('/sign-out', signOut)
router.post('/sign-in', signIn)
router.post('/verify-email', verifyEmail)
router.post('/resend-verification-email', resendVerificationEmail)
router.post('/forgot-password', forgotPassword)
router.post('/reset-password/:token', resetPassword)
router.post('/update-password', updatePassword)

export default router
