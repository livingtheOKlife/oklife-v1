import { Box } from '@mui/material'
import { useState } from 'react'
import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { MdVisibility, MdVisibilityOff } from 'react-icons/md'
import { FormControl } from '../utils/FormControl'
import FormLabel from '../utils/FormLabel'
import InputButton from '../../buttons/InputButton'
import FormError from '../utils/FormError'
/**
 * Form values managed by the confirm-password input.
 *
 * @property {string} password - The password entered by the user.
 * @property {string} confirmPassword - The password confirmation entered by
 * the user and used to verify that the intended password has been confirmed.
 */
type FormValues = {
  password: string
  confirmPassword: string
}
/**
 * Props accepted by the {@link ConfirmPasswordInput} component.
 *
 * @property {UseFormRegister<FormValues>} register - React Hook Form's
 * registration function used to register the confirm-password field and
 * apply its validation rules.
 * @property {FieldErrors<FormValues>} errors - Validation errors generated
 * by React Hook Form for the confirm-password field.
 */
type Props = {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}
/**
 * Renders a confirm-password form field with validation feedback and a
 * password visibility toggle.
 *
 * The component registers the `confirmPassword` field with React Hook Form
 * and requires the user to provide a value before the form can be
 * considered valid.
 *
 * The entered password is masked by default and can be toggled between
 * password and plain-text visibility using the adjacent {@link InputButton}.
 *
 * Validation errors supplied by React Hook Form are displayed beneath the
 * input through {@link FormError}.
 *
 * @param {Props} props - Component properties.
 * @param {UseFormRegister<FormValues>} props.register - React Hook Form
 * registration function for the confirm-password field.
 * @param {FieldErrors<FormValues>} props.errors - React Hook Form validation
 * errors used to display feedback for the confirm-password field.
 *
 * @returns {JSX.Element} A form control containing the confirm-password
 * input, visibility toggle, and optional validation error message.
 */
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