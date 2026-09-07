import { useDispatch, useSelector } from 'react-redux'
import MainContainer from '../components/layout/MainContainer'
import type { AuthStateType } from '../store'
import { Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Box, useTheme } from '@mui/material'
import { useAppContext } from '../hooks/useAppContext'
import { useSignInMutation } from '../api/authApiSlice'
import FormWidget from '../components/shared/forms/FormWidget'
import { useForm } from 'react-hook-form'
import { FormControl } from '../components/shared/forms/FormControl'
import FormLabel from '../components/shared/forms/FormLabel'
import FormError from '../components/shared/forms/FormError'
import { MdDraw, MdVisibility, MdVisibilityOff } from 'react-icons/md'
import { setCredentials } from '../api/authSlice'
import FormButton from '../components/shared/forms/FormButton'
import Spinner from '../components/shared/Spinner'

const SignInPage = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  useEffect(() => {
    if (userInfo) {
      navigate('/')
    }
  }, [navigate, userInfo])
  const { palette } = useTheme()
  const { setAlertActive } = useAppContext()
  const [ signIn, { isLoading } ] = useSignInMutation()
  const {
    register,
    formState: { errors },
    getValues,
    handleSubmit
  } = useForm({
    defaultValues: {
      email: '',
      password: ''
    },
    mode: 'all'
  })
  const [ showPassword, setShowPassword ] = useState(false)
  const onSubmit = async () => {
    try {
      const res = await signIn({
        email: getValues('email'),
        password: getValues('password')
      }).unwrap()
      dispatch(setCredentials({...res}))
      setAlertActive(`Welcome back!`, 'success')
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
          <h2>Welcome back!</h2>
          <span>Enter your details below</span>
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
          <FormLabel>Password</FormLabel>
          <Box component='div' style={{
            position: 'relative',
            width: '100%'
          }}>
            <input type={showPassword ? 'text' : 'password'} placeholder='Choose a password' {
              ...register('password', {
                required: { value: true, message: 'Please enter a password' },
                minLength: { value: 6, message: 'Password must be at least 6 characters' },
                maxLength: { value: 50, message: 'Password must be no more than 50 characters' },
                pattern: {
                  value: /^(?!.*\s)(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[~`!@#$%^&*()--+={}[\]|\\:;''<>,.?/_₹])/,
                  message: 'Passwords must contain at least one uppercase, and one lowercase letter, one number, and one special character.'
                }
              })
            } />
            <button type='button' className='input-btn' onClick={() => setShowPassword(!showPassword)} style={{
              position: 'absolute',
              top: '0',
              right: '0',
              bottom: '0',
              display: 'flex',
              alignItems: 'center',
              padding: '0 1rem',
              fontSize: '1rem',
              color: palette.grey[200]
            }}>
              {
                showPassword ? <MdVisibilityOff /> : <MdVisibility />
              }
            </button>
          </Box>
          {
            errors.password && <FormError>{errors.password.message}</FormError>
          }
        </FormControl>
        <FormControl component='div'>
          <Link to='/forgot-password' style={{
            margin: '0.25rem auto',
            color: palette.primary.main
          }}>Forgot password</Link>
        </FormControl>
        <FormControl component='div'>
          {
            isLoading ? <Spinner />
            : <FormButton>
                <MdDraw fontSize={'1rem'} />
                <span>Sign in</span>
              </FormButton>
          }
        </FormControl>
        <FormControl component='div' sx={{
          textAlign: 'center'
        }}>
          <span>You don't have an account with us?</span>
          <Link to='/create-account' style={{
            margin: '0.25rem auto',
            color: palette.primary.main
          }}>Sign up instead</Link>
        </FormControl>
      </FormWidget>
    </MainContainer>
  )
}

export default SignInPage