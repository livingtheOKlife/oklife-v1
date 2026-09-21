import { useTheme } from '@mui/material'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { MdDraw } from 'react-icons/md'
import { useAppContext } from '../../../hooks/useAppContext'
import { useSignInMutation } from '../../../api/authApiSlice'
import { setCredentials } from '../../../api/authSlice'
import FormWidget from '../../../components/shared/forms/utils/FormWidget'
import { FormControl } from '../../../components/shared/forms/utils/FormControl'
import EmailInput from './inputs/EmailInput'
import PasswordInput from './inputs/PasswordInput'
import FormButton from '../../../components/shared/forms/utils/FormButton'

const SignInForm = () => {
  const { setAlertActive } = useAppContext()
  const [ signIn, { isLoading } ] = useSignInMutation()
  const { palette } = useTheme()
  const {
    register,
    formState: { errors },
    getValues,
    handleSubmit
  } = useForm({
    defaultValues: {
      email: '',
      password: ''
    },
    mode: 'all'
  })
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const onSubmit = async () => {
    try {
      const res = await signIn({
        email: getValues('email'),
        password: getValues('password')
      }).unwrap()
      dispatch(setCredentials({...res}))
      setAlertActive(`Welcome back!`, 'success')
      navigate('/')
    } catch (error: unknown) {
      const err = error as {
        data: {
          message: string
        }
      }
      setAlertActive(err.data.message, 'error')
    }
  }
  return (
    <FormWidget onSubmit={handleSubmit(onSubmit)}>
      <FormControl component='div' sx={{
        textAlign: 'center'
      }}>
        <h2>Welcome back!</h2>
        <span>Enter your details below</span>
      </FormControl>
      <EmailInput register={register} errors={errors} />
      <PasswordInput register={register} errors={errors} />
      <FormControl component='div'>
        <Link to='/forgot-password' style={{
          margin: '0.25rem auto',
          color: palette.primary.main
        }}>Forgot password</Link>
      </FormControl>
      <FormButton isLoading={isLoading}>
        <MdDraw fontSize={'1rem'} />
        <span>Sign in</span>
      </FormButton>
      <FormControl component='div' sx={{
        textAlign: 'center'
      }}>
        <span>You don't have an account with us?</span>
        <Link to='/create-account' style={{
          margin: '0.25rem auto',
          color: palette.primary.main
        }}>Sign up instead</Link>
      </FormControl>
    </FormWidget>
  )
}

export default SignInForm