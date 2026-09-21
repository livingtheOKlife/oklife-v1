import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { MdMail } from 'react-icons/md'
import { useAppContext } from '../../../hooks/useAppContext'
import { useForgotPasswordMutation } from '../../../api/authApiSlice'
import FormWidget from '../../../components/shared/forms/utils/FormWidget'
import { FormControl } from '../../../components/shared/forms/utils/FormControl'
import EmailInput from './inputs/EmailInput'
import FormButton from '../../../components/shared/forms/utils/FormButton'

const ForgotPasswordForm = () => {
  const navigate = useNavigate()
  const { setAlertActive } = useAppContext()
  const [ forgotPassword, { isLoading } ] = useForgotPasswordMutation()
  const {
    register,
    formState: { errors },
    getValues,
    handleSubmit
  } = useForm({
    defaultValues: {
      email: ''
    },
    mode: 'all'
  })
  const onSubmit = async () => {
    try {
      await forgotPassword({ email: getValues('email') }).unwrap()
      setAlertActive('An email has been sent to you', 'success')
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