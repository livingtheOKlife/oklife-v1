import { Box } from '@mui/material'
import { useState } from 'react'
import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { MdVisibility, MdVisibilityOff } from 'react-icons/md'
import { FormControl } from '../utils/FormControl'
import FormLabel from '../utils/FormLabel'
import InputButton from '../../buttons/InputButton'
import FormError from '../utils/FormError'

type FormValues = {
  newPassword: string
}

type Props = {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}

const NewPasswordInput = (props: Props) => {
  const [ showNewPassword, setShowNewPassword ] = useState(false)
  return (
    <FormControl component='div'>
      <FormLabel>New Password</FormLabel>
      <Box component='div' style={{
        position: 'relative',
        width: '100%'
      }}>
        <input type={showNewPassword ? 'text' : 'password'} placeholder='Choose a password' {
          ...props.register('newPassword', {
            required: { value: true, message: 'Please enter a password' },
            minLength: { value: 6, message: 'Password must be at least 6 characters' },
            maxLength: { value: 50, message: 'Password must be no more than 50 characters' },
            pattern: {
              value: /^(?!.*\s)(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[~`!@#$%^&*()--+={}[\]|\\:;''<>,.?/_₹])/,
              message: 'Passwords must contain at least one uppercase, and one lowercase letter, one number, and one special character.'
            }
          })
        } />
        <InputButton onClick={() => setShowNewPassword(!showNewPassword)}>
          {
            showNewPassword ? <MdVisibilityOff /> : <MdVisibility />
          }
        </InputButton>
      </Box>
      {
        props.errors.newPassword && <FormError>{props.errors.newPassword.message}</FormError>
      }
    </FormControl>
  )
}

export default NewPasswordInput