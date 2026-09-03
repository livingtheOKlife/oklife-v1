import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { useAppContext } from '../hooks/useAppContext'
import type { AuthStateType } from '../store'
import { useCreateAccountMutation } from '../api/authApiSlice'
import { setCredentials } from '../api/authSlice'
import { useForm } from 'react-hook-form'
import { Box, useTheme } from '@mui/material'
import { MdDraw, MdVisibility, MdVisibilityOff } from 'react-icons/md'
import MainContainer from '../components/layout/MainContainer'
import FormWidget from '../components/shared/forms/FormWidget'
import { FormControl } from '../components/shared/forms/FormControl'
import FormLabel from '../components/shared/forms/FormLabel'
import FormButton from '../components/shared/forms/FormButton'
import Spinner from '../components/shared/Spinner'

const CreateAccountPage = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  useEffect(() => {
    if (userInfo) {
      navigate('/')
    }
  }, [navigate, userInfo])
  const { palette } = useTheme()
  const { setAlertActive } = useAppContext()
  const [ createAccount, { isLoading } ] = useCreateAccountMutation()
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
  const [ showPassword, setShowPassword ] = useState(false)
  const [ showConfirmPassword, setShowConfirmPassword ] = useState(false)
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
    <MainContainer>
      <FormWidget onSubmit={handleSubmit(onSubmit)}>
        <FormControl component='div' sx={{
          textAlign: 'center'
        }}>
          <h2>Welcome!</h2>
          <span>Enter your details below</span>
        </FormControl>
        <FormControl component='div'>
          <FormLabel>Username</FormLabel>
          <input type='text' placeholder='Choose a username' {
            ...register('username', {
              required: { value: true, message: 'Please enter a username' },
              minLength: { value: 2, message: 'Username must be at least 2 characters' },
              maxLength: { value: 16, message: 'Username must be no more than 16 characters' },
              pattern: {
                value: /^(?=[\w.-])(?:[\d_.-]*[a-zA-Z])[\w.-]*$/,
                message: 'Usernames must contain at least one letter, and can only contain letters, numbers, and _ . -',
              },
            })
          } />
          {
            errors.username && <span style={{
              padding: '0 1rem',
              fontSize: '0.7rem',
              color: palette.error.main
            }}>{errors.username.message}</span>
          }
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
            errors.email && <span style={{
              padding: '0 1rem',
              fontSize: '0.7rem',
              color: palette.error.main
            }}>{errors.email.message}</span>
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
            errors.password && <span style={{
              padding: '0 1rem',
              fontSize: '0.7rem',
              color: palette.error.main
            }}>{errors.password.message}</span>
          }
        </FormControl>
        <FormControl component='div'>
          <FormLabel>Confirm Password</FormLabel>
          <Box component='div' style={{
            position: 'relative',
            width: '100%'
          }}>
            <input type={showConfirmPassword ? 'text' : 'password'} placeholder='Confirm your password' {
              ...register('confirmPassword', {
                required: { value: true, message: 'Please confirm your password' },
                // validate: (value) => value === getValues('password') || 'Passwords do not match'
              })
            } />
            <button type='button' className='input-btn' onClick={() => setShowConfirmPassword(!showConfirmPassword)} style={{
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
                showConfirmPassword ? <MdVisibilityOff /> : <MdVisibility />
              }
            </button>
          </Box>
          {
            errors.confirmPassword && <span style={{
              padding: '0 1rem',
              fontSize: '0.7rem',
              color: palette.error.main
            }}>{errors.confirmPassword.message}</span>
          }
        </FormControl>
        <FormControl component='div'>
          {
            isLoading ? <Spinner />
            : <FormButton>
                <MdDraw fontSize={'1rem'} />
                <span>Sign up</span>
              </FormButton>
          }
        </FormControl>
        <FormControl component='div' sx={{
          textAlign: 'center'
        }}>
          <span>Already have an account with us?</span>
          <Link to='/sign-in' style={{
            marginTop: '0.25rem',
            color: palette.primary.main
          }}>Sign up instead</Link>
        </FormControl>
      </FormWidget>
    </MainContainer>
  )
}

export default CreateAccountPage