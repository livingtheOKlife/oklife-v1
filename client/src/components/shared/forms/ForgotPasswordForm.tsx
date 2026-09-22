import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { MdMail } from 'react-icons/md'
import { useAppContext } from '../../../hooks/useAppContext'
import { useForgotPasswordMutation } from '../../../api/authApiSlice'
import FormWidget from '../../../components/shared/forms/utils/FormWidget'
import { FormControl } from '../../../components/shared/forms/utils/FormControl'
import EmailInput from './inputs/EmailInput'
import FormButton from '../../../components/shared/forms/utils/FormButton'
/**
 * Form values managed by the forgot-password form.
 *
 * @property {string} email - Email address associated with the user's account.
 */
type FormValues = {
  email: string
}
/**
 * Renders the forgot-password form used to request a password-reset email.
 *
 * The form allows the user to submit their email address. On successful
 * submission, a success alert is displayed and the user is redirected to
 * the home page.
 *
 * If the password-reset request fails, the API-provided error message is
 * displayed through the application's alert system.
 *
 * @returns {JSX.Element} The forgot-password form containing an email input
 * and a button for requesting password-reset assistance.
 */
const ForgotPasswordForm = () => {
  const navigate = useNavigate()
  const { setAlertActive } = useAppContext()
  const [ forgotPassword, { isLoading } ] = useForgotPasswordMutation()
  const {
    register,
    formState: { errors },
    handleSubmit
  } = useForm<FormValues>({
    defaultValues: {
      email: ''
    },
    mode: 'all'
  })
/**
 * Handles submission of the forgot-password form.
 *
 * Sends the submitted email address to the password-reset API endpoint.
 * On success, displays a confirmation alert and redirects the user to
 * the home page.
 *
 * If the request fails, the API error message is displayed through the
 * application's alert system.
 *
 * @async
 * @returns {Promise<void>} Resolves after the password-reset request has
 * completed and the result has been handled.
 */
  const onSubmit = async (data:FormValues) => {
    try {
      await forgotPassword({ email: data.email }).unwrap()
      setAlertActive('An email has been sent to you', 'success')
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
        <h2>Don't panic!</h2>
        <span>Enter your email address below, we'll take it from there!</span>
      </FormControl>
      <EmailInput register={register} errors={errors} />
      <FormButton isLoading={isLoading}>
        <MdMail />
        <span>Send help</span>
      </FormButton>
    </FormWidget>
  )
}

export default ForgotPasswordForm