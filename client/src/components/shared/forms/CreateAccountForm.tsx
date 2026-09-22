import { useTheme } from '@mui/material'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { MdDraw } from 'react-icons/md'
import { useAppContext } from '../../../hooks/useAppContext'
import { useCreateAccountMutation } from '../../../api/authApiSlice'
import { setCredentials } from '../../../api/authSlice'
import FormWidget from '../../../components/shared/forms/utils/FormWidget'
import { FormControl } from '../../../components/shared/forms/utils/FormControl'
import EmailInput from './inputs/EmailInput'
import UsernameInput from './inputs/UsernameInput'
import PasswordInput from './inputs/PasswordInput'
import ConfirmPasswordInput from './inputs/ConfirmPasswordInput'
import FormButton from '../../../components/shared/forms/utils/FormButton'
/**
 * Form values managed by the sign-in form.
 *
 * @property {string} email - Email address associated with the user's account.
 * @property {string} password - Password used to authenticate the user.
 */
type FormValues = {
  username: string
  email: string
  password: string
  confirmPassword: string
}
/**
 * Renders the account-registration form used to create a new user account.
 *
 * The form collects a username, email address, password, and password
 * confirmation using the shared form input components. Form validation is
 * handled by React Hook Form, while account creation is performed through
 * the {@link useCreateAccountMutation} RTK Query mutation.
 *
 * On successful account creation, the returned authentication credentials
 * are stored in the Redux authentication state, a success alert is shown,
 * and the user is redirected to the email-verification page.
 *
 * If the submitted passwords do not match, account creation is prevented
 * and an error alert is displayed. API errors are also surfaced through
 * the application's alert system.
 *
 * @returns {JSX.Element} The account-registration form containing username,
 * email, password, password confirmation, submission controls, and a link
 * to the sign-in page.
 */
const CreateAccountForm = () => {
  const { setAlertActive } = useAppContext()
  const [ createAccount, { isLoading } ] = useCreateAccountMutation()
  const { palette } = useTheme()
  const {
    register,
    formState: { errors },
    handleSubmit
  } = useForm<FormValues>({
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'all'
  })
  const dispatch = useDispatch()
  const navigate = useNavigate()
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
 * @param {FormValues} data - Form data containing the user's email and password.
 * @returns {Promise<void>} A promise that resolves when the authentication
 * request and resulting state updates have completed.
 */
  const onSubmit = async (data:FormValues) => {
    try {
      if(data.password !== data.confirmPassword) {
        setAlertActive('Passwords do not match', 'error')
      } else {
        const res = await createAccount({
          username: data.username,
          email: data.email,
          password: data.password
        }).unwrap()
        dispatch(setCredentials({...res}))
        setAlertActive(`Welcome, ${data.username}`, 'success')
        navigate('/verify-email')
      }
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
        <h2>Welcome!</h2>
        <span>Enter your details below</span>
      </FormControl>
      <UsernameInput register={register} errors={errors} />
      <EmailInput register={register} errors={errors} />
      <PasswordInput register={register} errors={errors} />
      <ConfirmPasswordInput register={register} errors={errors} />
      <FormButton isLoading={isLoading}>
        <MdDraw fontSize={'1rem'} />
        <span>Sign up</span>
      </FormButton>
      <FormControl component='div' sx={{
        textAlign: 'center'
      }}>
        <span>Already have an account with us?</span>
        <Link to='/sign-in' style={{
          margin: '0.25rem auto',
          color: palette.primary.main
        }}>Sign in instead</Link>
      </FormControl>
    </FormWidget>
  )
}

export default CreateAccountForm