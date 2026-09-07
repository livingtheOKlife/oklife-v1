import { Box, useTheme } from '@mui/material'
import MainContainer from '../components/layout/MainContainer'
import { FormControl } from '../components/shared/forms/FormControl'
import FormLabel from '../components/shared/forms/FormLabel'
import FormWidget from '../components/shared/forms/FormWidget'
import { MdDraw, MdVisibility, MdVisibilityOff } from 'react-icons/md'
import Spinner from '../components/shared/Spinner'
import FormButton from '../components/shared/forms/FormButton'
import { useDispatch, useSelector } from 'react-redux'
import type { AuthStateType } from '../store'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useUpdatePasswordMutation } from '../api/authApiSlice'
import { useAppContext } from '../hooks/useAppContext'
import { useForm } from 'react-hook-form'
import FormError from '../components/shared/forms/FormError'
import { setCredentials } from '../api/authSlice'

const UpdatePasswordPage = () => {
  const { userInfo } = useSelector((state: AuthStateType) => state.auth)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  useEffect(() => {
    if (!userInfo) {
      navigate('/')
    }
  }, [navigate, userInfo])
  const { palette } = useTheme()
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
    const [ showCurrentPassword, setShowCurrentPassword ] = useState(false)
    const [ showNewPassword, setShowNewPassword ] = useState(false)
    const [ showConfirmNewPassword, setShowConfirmNewPassword ] = useState(false)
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
    <MainContainer>
      <FormWidget onSubmit={handleSubmit(onSubmit)}>
        <FormControl component='div'>
          <h2>No problem</h2>
          <span>Confirm you current password below, then tell us your new one</span>
        </FormControl>
        <FormControl component='div'>
          <FormLabel>Current Password</FormLabel>
          <Box component='div' style={{
            position: 'relative',
            width: '100%'
          }}>
            <input type={showCurrentPassword ? 'text' : 'password'} placeholder='Choose a password' {
              ...register('currentPassword', {
                required: { value: true, message: 'Please enter a password' },
                minLength: { value: 6, message: 'Password must be at least 6 characters' },
                maxLength: { value: 50, message: 'Password must be no more than 50 characters' },
                pattern: {
                  value: /^(?!.*\s)(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[~`!@#$%^&*()--+={}[\]|\\:;''<>,.?/_₹])/,
                  message: 'Passwords must contain at least one uppercase, and one lowercase letter, one number, and one special character.'
                }
              })
            } />
            <button type='button' className='input-btn' onClick={() => setShowCurrentPassword(!showCurrentPassword)} style={{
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
                showCurrentPassword ? <MdVisibilityOff /> : <MdVisibility />
              }
            </button>
          </Box>
          {
            errors.currentPassword && <FormError>{errors.currentPassword.message}</FormError>
          }
        </FormControl>
        <FormControl component='div'>
          <FormLabel>New Password</FormLabel>
          <Box component='div' style={{
            position: 'relative',
            width: '100%'
          }}>
            <input type={showNewPassword ? 'text' : 'password'} placeholder='Choose a password' {
              ...register('newPassword', {
                required: { value: true, message: 'Please enter a password' },
                minLength: { value: 6, message: 'Password must be at least 6 characters' },
                maxLength: { value: 50, message: 'Password must be no more than 50 characters' },
                pattern: {
                  value: /^(?!.*\s)(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[~`!@#$%^&*()--+={}[\]|\\:;''<>,.?/_₹])/,
                  message: 'Passwords must contain at least one uppercase, and one lowercase letter, one number, and one special character.'
                }
              })
            } />
            <button type='button' className='input-btn' onClick={() => setShowNewPassword(!showNewPassword)} style={{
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
                showNewPassword ? <MdVisibilityOff /> : <MdVisibility />
              }
            </button>
          </Box>
          {
            errors.newPassword && <FormError>{errors.newPassword.message}</FormError>
          }
        </FormControl>
        <FormControl component='div'>
          <FormLabel>Confirm New Password</FormLabel>
          <Box component='div' style={{
            position: 'relative',
            width: '100%'
          }}>
            <input type={showConfirmNewPassword ? 'text' : 'password'} placeholder='Confirm your password' {
              ...register('confirmNewPassword', {
                required: { value: true, message: 'Please confirm your password' },
                // validate: (value) => value === getValues('password') || 'Passwords do not match'
              })
            } />
            <button type='button' className='input-btn' onClick={() => setShowConfirmNewPassword(!showConfirmNewPassword)} style={{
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
                showConfirmNewPassword ? <MdVisibilityOff /> : <MdVisibility />
              }
            </button>
          </Box>
          {
            errors.confirmNewPassword && <FormError>{errors.confirmNewPassword.message}</FormError>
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

export default UpdatePasswordPage