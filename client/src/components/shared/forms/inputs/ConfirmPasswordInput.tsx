import { Box } from '@mui/material'
import { useState } from 'react'
import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { MdVisibility, MdVisibilityOff } from 'react-icons/md'
import { FormControl } from '../utils/FormControl'
import FormLabel from '../utils/FormLabel'
import InputButton from '../../buttons/InputButton'
import FormError from '../utils/FormError'

type FormValues = {
  password: string
  confirmPassword: string
}

type Props = {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}

const ConfirmPasswordInput = (props: Props) => {
  const [ showConfirmPassword, setShowConfirmPassword ] = useState(false)
  return (
    <FormControl component='div'>
      <FormLabel>Confirm Password</FormLabel>
      <Box component='div' style={{
        position: 'relative',
        width: '100%'
      }}>
        <input type={showConfirmPassword ? 'text' : 'password'} placeholder='Confirm your password' {
          ...props.register('confirmPassword', {
            required: { value: true, message: 'Please confirm your password' },
          })
        } />
        <InputButton onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
          {
            showConfirmPassword ? <MdVisibilityOff /> : <MdVisibility />
          }
        </InputButton>
      </Box>
      {
        props.errors.confirmPassword && <FormError>{props.errors.confirmPassword.message}</FormError>
      }
    </FormControl>
  )
}

export default ConfirmPasswordInput