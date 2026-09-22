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
/**
 * Form values managed by the sign-in form.
 *
 * @property {string} email - Email address associated with the user's account.
 * @property {string} password - Password used to authenticate the user.
 */
type FormValues = {
  email: string
  password: string
}
/**
 * Renders the sign-in form used to authenticate an existing user.
 *
 * The form collects the user's email address and password and submits them
 * through the authentication API.
 *
 * On successful authentication, the returned user credentials are stored in
 * the Redux authentication state, a success alert is displayed, and the user
 * is redirected to the home page.
 *
 * If authentication fails, an error alert is displayed using the API-provided
 * error message.
 *
 * The form also provides navigation to the password recovery and account
 * creation pages.
 *
 * @returns {JSX.Element} The sign-in form containing email and password inputs,
 * a password recovery link, a submit button, and a link to the account
 * creation page.
 */
const SignInForm = () => {
  const { setAlertActive } = useAppContext()
  const [ signIn, { isLoading } ] = useSignInMutation()
  const { palette } = useTheme()
  const {
    register,
    formState: { errors },
    handleSubmit
  } = useForm<FormValues>({
    defaultValues: {
      email: '',
      password: ''
    },
    mode: 'all'
  })
  const navigate = useNavigate()
  const dispatch = useDispatch()
/**
 * Submits the user's sign-in credentials for authentication.
 *
 * The credentials are sent to the authentication API. On successful
 * authentication, the returned credentials are stored in Redux, a welcome
 * alert is displayed, and the user is redirected to the home page.
 *
 * If authentication fails, an error alert is displayed using the API-provided
 * error message.
 *
 * @returns {Promise<void>} A promise that resolves when the authentication
 * request and resulting state updates have completed.
 */
  const onSubmit = async (data:FormValues) => {
    try {
      const res = await signIn({
        email: data.email,
        password: data.password
      }).unwrap()
      dispatch(setCredentials({...res}))
      setAlertActive(`Welcome back!`, 'success')
      navigate('/')
    } catch (error:unknown) {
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