import { MdMail } from 'react-icons/md'
import { useForgotPasswordMutation } from '../api/authApiSlice'
import MainContainer from '../components/layout/MainContainer'
import FormButton from '../components/shared/forms/FormButton'
import { FormControl } from '../components/shared/forms/FormControl'
import FormLabel from '../components/shared/forms/FormLabel'
import FormWidget from '../components/shared/forms/FormWidget'
import Spinner from '../components/shared/Spinner'
import { useForm } from 'react-hook-form'
import FormError from '../components/shared/forms/FormError'
import { useNavigate } from 'react-router-dom'
import type { AuthStateType } from '../store'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'
import { useAppContext } from '../hooks/useAppContext'

const ForgotPasswordPage = () => {
  const { userInfo } = useSelector((state: AuthStateType) => state.auth)
  const navigate = useNavigate()
  useEffect(() => {
    if (userInfo) {
      navigate('/')
    }
  }, [navigate, userInfo])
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
    <MainContainer>
      <FormWidget onSubmit={handleSubmit(onSubmit)}>
        <FormControl component='div' sx={{
          textAlign: 'center'
        }}>
          <h2>Don't panic!</h2>
          <span>Enter your email address below, we'll take it from there!</span>
        </FormControl>
        <FormControl component='div'>
          <FormLabel>Email</FormLabel>
          <input type='email' placeholder='Enter your email address' {
            ...register('email', {
              required: {
                value: true,
                message: 'Please enter your email address'
              },
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: 'Please enter a valid email address',
              },
            })
          } />
          {
            errors.email && <FormError>{errors.email.message}</FormError>
          }
        </FormControl>
        <FormControl component='div'>
          {
            isLoading ? <Spinner />
            : <FormButton>
              <MdMail />
              <span>Send help</span>
            </FormButton>
          }
        </FormControl>
      </FormWidget>
    </MainContainer>
  )
}

export default ForgotPasswordPage