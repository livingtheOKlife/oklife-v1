import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { MdDraw } from 'react-icons/md'
import { useAppContext } from '../../../hooks/useAppContext'
import { useResetPasswordMutation } from '../../../api/authApiSlice'
import FormWidget from '../../../components/shared/forms/utils/FormWidget'
import { FormControl } from '../../../components/shared/forms/utils/FormControl'
import PasswordInput from './inputs/PasswordInput'
import ConfirmPasswordInput from './inputs/ConfirmPasswordInput'
import FormButton from '../../../components/shared/forms/utils/FormButton'
/**
 * Form values managed by the reset-password form.
 *
 * @property {string} password - New password selected by the user.
 * @property {string} confirmPassword - Confirmation of the new password.
 */
type FormValues = {
  password: string
  confirmPassword: string
}
/**
 * Renders the reset-password form used to set a new account password.
 *
 * The form requires the user to enter and confirm a new password. The
 * password-reset token is obtained from the route parameters and submitted
 * together with the new password to the reset-password API endpoint.
 *
 * On successful password reset, the returned credentials are stored in the
 * Redux authentication state, a success alert is displayed, and the user
 * is redirected to the home page.
 *
 * If the passwords do not match, an error alert is displayed and the
 * password-reset request is not submitted.
 *
 * If the API request fails, the API-provided error message is displayed
 * through the application's alert system.
 *
 * @returns {JSX.Element} The reset-password form containing new-password
 * and password-confirmation inputs and a password-reset button.
 */
const ResetPasswordForm = () => {
  const { token } = useParams()
  const { setAlertActive } = useAppContext()
  const [ resetPassword, { isLoading } ] = useResetPasswordMutation()
  const {
    register,
    formState: { errors },
    handleSubmit
  } = useForm<FormValues>({
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
    mode: 'all'
  })
  const navigate = useNavigate()
/**
 * Handles submission of the reset-password form.
 *
 * Validates that the new password and confirmation password match before
 * submitting the password-reset request. The reset token is taken from
 * the route parameters.
 *
 * On successful submission, the returned authentication credentials are
 * stored in Redux, a success alert is displayed, and the user is redirected
 * to the home page.
 *
 * If the passwords do not match, an error alert is displayed and the API
 * request is skipped.
 *
 * If the API request fails, the API-provided error message is displayed
 * through the application's alert system.
 *
 * @async
 * @returns {Promise<void>} Resolves after the password-reset operation has
 * completed or its error has been handled.
 */
  const onSubmit = async (data:FormValues) => {
    if (data.password !== data.confirmPassword) {
      setAlertActive('Passwords do not match', 'error')
    } else {
      try {
        await resetPassword({ token: token, password: data.password }).unwrap()
        setAlertActive('Password reset successfully!', 'success')
        navigate('/sign-in')
      } catch (error:unknown) {
        const err = error as {
          data: {
            message: string
          }
        }
        setAlertActive(err.data.message, 'error')
      }
    }
  }
  return (
    <FormWidget onSubmit={handleSubmit(onSubmit)}>
      <FormControl component='div' sx={{
        textAlign: 'center'
      }}>
        <h2>Nearly there!</h2>
        <span>Enter your new password below</span>
      </FormControl>
      <PasswordInput register={register} errors={errors} />
      <ConfirmPasswordInput register={register} errors={errors} />
      <FormButton isLoading={isLoading}>
        <MdDraw fontSize={'1rem'} />
        <span>Change password</span>
      </FormButton>
    </FormWidget>
  )
}

export default ResetPasswordForm