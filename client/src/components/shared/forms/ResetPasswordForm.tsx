import { useDispatch } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { MdDraw } from 'react-icons/md'
import { useAppContext } from '../../../hooks/useAppContext'
import { useResetPasswordMutation } from '../../../api/authApiSlice'
import { setCredentials } from '../../../api/authSlice'
import FormWidget from '../../../components/shared/forms/utils/FormWidget'
import { FormControl } from '../../../components/shared/forms/utils/FormControl'
import PasswordInput from './inputs/PasswordInput'
import ConfirmPasswordInput from './inputs/ConfirmPasswordInput'
import FormButton from '../../../components/shared/forms/utils/FormButton'

const ResetPasswordForm = () => {
  const { token } = useParams()
  const { setAlertActive } = useAppContext()
  const [ resetPassword, { isLoading } ] = useResetPasswordMutation()
  const {
    register,
    formState: { errors },
    getValues,
    handleSubmit
  } = useForm({
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
    mode: 'all'
  })
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const onSubmit = async () => {
    if (getValues('password') !== getValues('confirmPassword')) {
      setAlertActive('Passwords do not match', 'error')
    } else {
      try {
        const res = await resetPassword({ token: token, password: getValues('password') }).unwrap()
        dispatch(setCredentials({...res}))
        setAlertActive('Password reset successfully!', 'success')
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