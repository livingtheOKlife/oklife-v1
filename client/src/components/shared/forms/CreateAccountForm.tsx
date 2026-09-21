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
    getValues,
    handleSubmit
  } = useForm({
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
 * Handles submission of the account-registration form.
 *
 * Verifies that the password and confirmation password match before
 * attempting to create the account. When validation succeeds, the handler
 * sends the username, email address, and password to the account-creation
 * API, stores the returned credentials in the Redux authentication state,
 * displays a success alert, and redirects the user to the email-verification
 * page.
 *
 * If the passwords do not match, account creation is skipped and an error
 * alert is displayed. API or submission errors are caught and surfaced
 * through the application's alert system.
 *
 * @returns {Promise<void>} A promise that resolves after the submission
 * process and any resulting side effects have completed.
 */
  const onSubmit = async () => {
    try {
      if(getValues('password') !== getValues('confirmPassword')) {
        setAlertActive('Passwords do not match', 'error')
      } else {
        const res = await createAccount({
          username: getValues('username'),
          email: getValues('email'),
          password: getValues('password')
        }).unwrap()
        dispatch(setCredentials({...res}))
        setAlertActive(`Welcome, ${getValues('username')}`, 'success')
        navigate('/verify-email')
      }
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