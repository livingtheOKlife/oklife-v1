import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { MdDraw } from 'react-icons/md'
import type { AuthStateType } from '../../../store'
import { useAppContext } from '../../../hooks/useAppContext'
import { useUpdatePasswordMutation } from '../../../api/authApiSlice'
import { setCredentials } from '../../../api/authSlice'
import FormWidget from '../../../components/shared/forms/utils/FormWidget'
import { FormControl } from '../../../components/shared/forms/utils/FormControl'
import CurrentPasswordInput from './inputs/CurrentPasswordInput'
import NewPasswordInput from './inputs/NewPasswordInput'
import ConfirmNewPassword from './inputs/ConfirmNewPassword'
import FormButton from '../../../components/shared/forms/utils/FormButton'
/**
 * Form values managed by the update-password form.
 *
 * @property {string} currentPassword - User's existing account password.
 * @property {string} newPassword - New password selected by the user.
 * @property {string} confirmNewPassword - Confirmation of the new password.
 */
type FormValues = {
  currentPassword: string
  newPassword: string
  confirmNewPassword: string
}
/**
 * Renders the update-password form used to change the authenticated user's
 * account password.
 *
 * The form requires the user's current password, a new password, and
 * confirmation of the new password. The authenticated user's email address
 * is obtained from the Redux authentication state and submitted with the
 * password update request.
 *
 * The new password and confirmation password are validated before the
 * update-password API request is made.
 *
 * On successful password update, the returned authentication credentials
 * are stored in the Redux authentication state, a success alert is
 * displayed, and the user is redirected to the home page.
 *
 * If the passwords do not match, an error alert is displayed and the
 * password update request is not submitted.
 *
 * If the API request fails, the API-provided error message is displayed
 * through the application's alert system.
 *
 * @returns {JSX.Element} The update-password form containing current
 * password, new password, password confirmation, and submission controls.
 */
const UpdatePasswordForm = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const { setAlertActive } = useAppContext()
  const [ updatePassword, { isLoading } ] = useUpdatePasswordMutation()
  const {
    register,
    formState: { errors },
    handleSubmit
  } = useForm<FormValues>({
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmNewPassword: ''
    },
    mode: 'all'
  })
  const navigate = useNavigate()
  const dispatch = useDispatch()
/**
 * Handles submission of the update-password form.
 *
 * Validates that the new password and confirmation password match before
 * submitting the password update request. The authenticated user's email,
 * current password, and new password are sent to the API.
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
 * @returns {Promise<void>} Resolves after the password-update operation has
 * completed or its error has been handled.
 */
  const onSubmit = async (data:FormValues) => {
    if (data.newPassword !== data.confirmNewPassword) {
      setAlertActive('Passwords do not match', 'error')
    } else {
      try {
        const res = await updatePassword({ email: userInfo.user.email, currentPassword: data.currentPassword, newPassword: data.newPassword }).unwrap()
        dispatch(setCredentials({...res}))
        setAlertActive('Password updated', 'success')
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
  }
  return (
    <FormWidget onSubmit={handleSubmit(onSubmit)}>
      <FormControl component='div' sx={{
        textAlign: 'center'
      }}>
        <h2>No problem</h2>
        <span>Confirm you current password below, then tell us your new one</span>
      </FormControl>
      <CurrentPasswordInput register={register} errors={errors} />
      <NewPasswordInput register={register} errors={errors} />
      <ConfirmNewPassword register={register} errors={errors} />
      <FormButton isLoading={isLoading}>
        <MdDraw fontSize={'1rem'} />
        <span>Change password</span>
      </FormButton>
    </FormWidget>
  )
}

export default UpdatePasswordForm