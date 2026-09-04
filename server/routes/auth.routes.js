import express from 'express'
import {
  createAccount,
  resendVerificationEmail,
  signIn,
  signOut,
  verifyEmail,
} from '../controllers/auth.controllers.js'

const router = express.Router()

router.post('/create-account', createAccount)
router.post('/sign-out', signOut)
router.post('/sign-in', signIn)
router.post('/verify-email', verifyEmail)
router.post('/resend-verification-email', resendVerificationEmail)

export default router
