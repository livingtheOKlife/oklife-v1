import { useTheme } from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { MdVerified } from 'react-icons/md'
import type { AuthStateType } from '../../../store'
import { useAppContext } from '../../../hooks/useAppContext'
import { useResendVerificationEmailMutation, useVerifyEmailMutation } from '../../../api/authApiSlice'
import { setCredentials } from '../../../api/authSlice'
import FormWidget from '../../../components/shared/forms/utils/FormWidget'
import { FormControl } from '../../../components/shared/forms/utils/FormControl'
import CodeInput from './inputs/CodeInput'
import FormButton from '../../../components/shared/forms/utils/FormButton'
import FormDivider from './utils/FormDivider'

type FormValues = {
  code: string
}

const VerifyEmailForm = () => {
  const { userInfo } = useSelector(
    (state: AuthStateType) => state.auth
  )
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { setAlertActive } = useAppContext()
  const { palette } = useTheme()
  const [ resend ] = useResendVerificationEmailMutation()
  const [ verifyEmail, { isLoading } ] = useVerifyEmailMutation()
  const {
    formState: { errors },
    setValue,
    watch,
    handleSubmit
  } = useForm<FormValues>({
    defaultValues: {
      code: ''
    },
    mode: 'onChange'
  })
  const code = watch('code')
  const onSubmit = async (data: FormValues) => {
    try {
      const res = await verifyEmail({
        email: userInfo.user.email,
        token: data.code
      }).unwrap()
      dispatch(setCredentials(res))
      setAlertActive('Email verified successfully', 'success')
      navigate('/')
    } catch (error: unknown) {
      const err = error as {
        data?: {
          message?: string
        }
        error?: string
      }
      setAlertActive(err.data?.message ?? err.error ?? 'Email verification failed', 'error')
    }
  }
  const onResend = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault()
    try {
      const res = await resend({ email: userInfo.user.email }).unwrap()
      dispatch(setCredentials(res))
      setAlertActive('A new code has been sent to your email', 'success')
      setValue('code', '')
      navigate('/verify-email')
    } catch (error: unknown) {
      const err = error as {
        data?: {
          message?: string
        }
        error?: string
      }
      setAlertActive(err.data?.message ?? err.error ?? 'Failed to resend verification code', 'error')
    }
  }
  return (
    <FormWidget onSubmit={handleSubmit(onSubmit)}>
      <FormControl component="div" sx={{
        textAlign: 'center'
      }}>
        <h2>Email Verification</h2>
        <span style={{
          alignSelf: 'center',
          maxWidth: '280px'
        }} >We have sent you an email with a 6 digit code. Enter your code below to verify your email address...</span>
      </FormControl>
      <CodeInput value={code} errors={errors} onChange={(value) => setValue('code', value)} />
      <FormButton isLoading={isLoading}>
        <MdVerified fontSize="1rem" />
        <span>Verify email</span>
      </FormButton>
      <FormControl component="div" sx={{
        textAlign: 'center'
      }}>
        <span>You didn't receive a code?</span>
        <span style={{
          margin: '0.25rem auto',
          color: palette.primary.main,
          cursor: 'pointer'
        }} onClick={onResend}>Resend code</span>
      </FormControl>
      <FormDivider />
      <FormControl component="div" sx={{
        textAlign: 'center'
      }}>
        <span>You can always verify your email later...</span>
        <Link to="/" style={{
          margin: '0.25rem auto',
          color: palette.primary.main,
          cursor: 'pointer'
        }}>Continue to home</Link>
      </FormControl>
    </FormWidget>
  )
}

export default VerifyEmailForm