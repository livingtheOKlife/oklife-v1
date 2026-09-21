import { Box } from '@mui/material'
import { useState } from 'react'
import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { MdVisibility, MdVisibilityOff } from 'react-icons/md'
import { FormControl } from '../utils/FormControl'
import FormLabel from '../utils/FormLabel'
import InputButton from '../../buttons/InputButton'
import FormError from '../utils/FormError'

type FormValues = {
  confirmNewPassword: string
}

type Props = {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}

const ConfirmNewPassword = (props: Props) => {
  const [ showConfirmNewPassword, setShowConfirmNewPassword ] = useState(false)
  return (
    <FormControl component='div'>
      <FormLabel>Confirm New Password</FormLabel>
      <Box component='div' style={{
        position: 'relative',
        width: '100%'
      }}>
        <input type={showConfirmNewPassword ? 'text' : 'password'} placeholder='Confirm your password' {
          ...props.register('confirmNewPassword', {
            required: { value: true, message: 'Please confirm your password' },
          })
        } />
        <InputButton onClick={() => setShowConfirmNewPassword(!showConfirmNewPassword)}>
          {
            showConfirmNewPassword ? <MdVisibilityOff /> : <MdVisibility />
          }
        </InputButton>
      </Box>
      {
        props.errors.confirmNewPassword && <FormError>{props.errors.confirmNewPassword.message}</FormError>
      }
    </FormControl>
  )
}

export default ConfirmNewPassword