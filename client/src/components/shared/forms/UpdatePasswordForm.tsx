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

const UpdatePasswordForm = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const { setAlertActive } = useAppContext()
  const [ updatePassword, { isLoading } ] = useUpdatePasswordMutation()
  const {
    register,
    formState: { errors },
    getValues,
    handleSubmit
  } = useForm({
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmNewPassword: ''
    },
    mode: 'all'
  })
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const onSubmit = async () => {
    if (getValues('newPassword') !== getValues('confirmNewPassword')) {
      setAlertActive('Passwords do not match', 'error')
    } else {
      try {
        const res = await updatePassword({ email: userInfo.user.email, currentPassword: getValues('currentPassword'), newPassword: getValues('newPassword') }).unwrap()
        dispatch(setCredentials({...res}))
        setAlertActive('Password updated', 'success')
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