import { useDispatch, useSelector } from 'react-redux'
import { useForm } from 'react-hook-form'
import { MdCheck, MdClose } from 'react-icons/md'
import type { AuthStateType } from '../../../store'
import { useAppContext } from '../../../hooks/useAppContext'
import { useUpdateUserMutation } from '../../../api/userApiSlice'
import { setCredentials } from '../../../api/authSlice'
import FormWidget from './utils/FormWidget'
import IconButton from '../buttons/IconButton'
import FirstNameInput from './inputs/FirstNameInput'
import SurnameInput from './inputs/SurnameInput'
import UsernameInput from './inputs/UsernameInput'
import EmailInput from './inputs/EmailInput'
import FormButton from './utils/FormButton'
/**
 * Form values managed by the update-user form.
 *
 * @property {string} firstName - User's first name.
 * @property {string} surname - User's surname.
 * @property {string} username - User's account username.
 * @property {string} email - User's email address.
 */
type FormValues = {
  firstName: string
  surname: string
  username: string
  email: string
}
/**
 * Props accepted by the {@link UpdateUserForm} component.
 *
 * @property {boolean} updateUserFormActive - Indicates whether the
 * user-details update form is currently active.
 * @property {(active: boolean) => void} setUpdateUserFormActive - Callback
 * used to change the visibility state of the update-user form.
 */
type Props = {
  updateUserFormActive: boolean
  setUpdateUserFormActive: (active: boolean) => void
}
/**
 * Renders a form for updating the authenticated user's account details.
 *
 * The form is pre-populated with the user's current first name, surname,
 * username, and email address. Submitted values are sent to the user update
 * API endpoint using the authenticated user's ID.
 *
 * On successful submission, the returned credentials are stored in the
 * Redux authentication state, a success alert is displayed, and the
 * update form is closed.
 *
 * If the update request fails, the API-provided error message is displayed
 * through the application's alert system.
 *
 * The form also provides a control for cancelling the update operation
 * without submitting any changes.
 *
 * @param {Props} props - Component properties controlling the form's
 * visibility and providing its visibility state setter.
 *
 * @returns {JSX.Element} The user-details update form containing inputs for
 * the user's first name, surname, username, and email address.
 */
const UpdateUserForm = (props: Props) => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const { setAlertActive } = useAppContext()
  const [ updateUser, { isLoading } ] = useUpdateUserMutation()
  const {
    register,
    formState: { errors },
    getValues,
    handleSubmit
  } = useForm<FormValues>({
    defaultValues: {
      firstName: userInfo.user.firstName,
      surname: userInfo.user.surname,
      username: userInfo.user.username,
      email: userInfo.user.email
    },
    mode: 'all'
  })
  const dispatch = useDispatch()
  const onSubmit = async () => {
    try {
      const res = await updateUser({
        firstName: getValues('firstName'),
        surname: getValues('surname'),
        username: getValues('username'),
        email: getValues('email'),
        userId: userInfo.user._id
      }).unwrap()
      dispatch(setCredentials(res))
      setAlertActive('User details updated successfully', 'success')
      props.setUpdateUserFormActive(!props.updateUserFormActive)
    } catch (error: unknown) {
      const err = error as {
        data?: {
          message?: string
        }
        error?: string
      }
      setAlertActive(err.data?.message ?? err.error ?? 'Failed to update user', 'error')
    }
  }
  return (
    <FormWidget onSubmit={handleSubmit(onSubmit)}>
      <IconButton sx={{
        alignSelf: 'flex-end'
      }} onClick={() => props.setUpdateUserFormActive(!props.updateUserFormActive)}>
        <MdClose />
      </IconButton>
      <FirstNameInput register={register} errors={errors} />
      <SurnameInput register={register} errors={errors} />
      <UsernameInput register={register} errors={errors} />
      <EmailInput register={register} errors={errors} />
      <FormButton isLoading={isLoading}>
        <MdCheck fontSize='1rem' />
        <span>Save details</span>
      </FormButton>
    </FormWidget>
  )
}

export default UpdateUserForm