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