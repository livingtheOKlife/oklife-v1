import { useNavigate, useParams } from 'react-router-dom'
import MainContainer from '../components/layout/MainContainer'
import { useDispatch, useSelector } from 'react-redux'
import type { AuthStateType } from '../store'
import { useEffect, useState } from 'react'
import { useResetPasswordMutation } from '../api/authApiSlice'
import { useAppContext } from '../hooks/useAppContext'
import { setCredentials } from '../api/authSlice'
import FormWidget from '../components/shared/forms/FormWidget'
import { FormControl } from '../components/shared/forms/FormControl'
import FormLabel from '../components/shared/forms/FormLabel'
import { Box, useTheme } from '@mui/material'
import { useForm } from 'react-hook-form'
import FormButton from '../components/shared/forms/FormButton'
import { MdDraw, MdVisibility, MdVisibilityOff } from 'react-icons/md'
import FormError from '../components/shared/forms/FormError'
import Spinner from '../components/shared/Spinner'

const ResetPasswordPage = () => {
  const { token } = useParams()
  const { userInfo } = useSelector((state: AuthStateType) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  useEffect(() => {
    if (userInfo) {
      navigate('/')
    }
  }, [navigate, userInfo])
  const { palette } = useTheme()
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
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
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
    <MainContainer>
      <FormWidget onSubmit={handleSubmit(onSubmit)}>
        <FormControl component='div' sx={{
          textAlign: 'center'
        }}>
          <h2>Nearly there!</h2>
          <span>Enter your new password below</span>
        </FormControl>
        <FormControl component='div'>
          <FormLabel>New Password</FormLabel>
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
          errors.confirmPassword && <FormError>{errors.confirmPassword.message}</FormError>
        }
      </FormControl>
      <FormControl component='div'>
        {
          isLoading ? <Spinner />
          : <FormButton>
              <MdDraw fontSize={'1rem'} />
              <span>Change password</span>
            </FormButton>
        }
      </FormControl>
      </FormWidget>
    </MainContainer>
  )
}

export default ResetPasswordPage