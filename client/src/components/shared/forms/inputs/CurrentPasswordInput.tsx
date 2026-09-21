import { Box } from '@mui/material'
import { useState } from 'react'
import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { MdVisibility, MdVisibilityOff } from 'react-icons/md'
import { FormControl } from '../utils/FormControl'
import FormLabel from '../utils/FormLabel'
import InputButton from '../../buttons/InputButton'
import FormError from '../utils/FormError'
/**
 * Form values managed by the current password input.
 *
 * @property {string} currentPassword - The user's existing password.
 */
type FormValues = {
  currentPassword: string
}
/**
 * Props accepted by the {@link CurrentPasswordInput} component.
 *
 * @property {UseFormRegister<FormValues>} register - React Hook Form's
 * registration function used to register the current password field and
 * apply its validation rules.
 * @property {FieldErrors<FormValues>} errors - Validation errors generated
 * by React Hook Form for the current password field.
 */
type Props = {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}
/**
 * Renders a controlled current-password form field with validation,
 * visibility toggling, and validation error feedback.
 *
 * The component registers the `currentPassword` field with React Hook Form
 * and requires the value to:
 *
 * - Be provided.
 * - Contain between 6 and 50 characters.
 * - Contain at least one uppercase letter.
 * - Contain at least one lowercase letter.
 * - Contain at least one number.
 * - Contain at least one special character.
 * - Contain no whitespace.
 *
 * The password visibility can be toggled between a masked password input
 * and a plain-text input using the adjacent {@link InputButton}.
 *
 * Validation feedback is rendered through {@link FormError} when the field
 * contains an error.
 *
 * @param {Props} props - Component properties.
 * @param {UseFormRegister<FormValues>} props.register - React Hook Form
 * registration function for the current password field.
 * @param {FieldErrors<FormValues>} props.errors - React Hook Form validation
 * errors used to display feedback for the current password field.
 *
 * @returns {JSX.Element} A form control containing the current password
 * input, visibility toggle, and optional validation error message.
 */
const CurrentPasswordInput = (props: Props) => {
  const [ showCurrentPassword, setShowCurrentPassword ] = useState(false)
  return (
    <FormControl component='div'>
      <FormLabel>Current Password</FormLabel>
      <Box component='div' style={{
        position: 'relative',
        width: '100%'
      }}>
        <input type={showCurrentPassword ? 'text' : 'password'} placeholder='Choose a password' {
          ...props.register('currentPassword', {
            required: { value: true, message: 'Please enter a password' },
            minLength: { value: 6, message: 'Password must be at least 6 characters' },
            maxLength: { value: 50, message: 'Password must be no more than 50 characters' },
            pattern: {
              value: /^(?!.*\s)(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[~`!@#$%^&*()--+={}[\]|\\:;''<>,.?/_₹])/,
              message: 'Passwords must contain at least one uppercase, and one lowercase letter, one number, and one special character.'
            }
          })
        } />
        <InputButton onClick={() => setShowCurrentPassword(!showCurrentPassword)}>
          {
            showCurrentPassword ? <MdVisibilityOff /> : <MdVisibility />
          }
        </InputButton>
      </Box>
      {
        props.errors.currentPassword && <FormError>{props.errors.currentPassword.message}</FormError>
      }
    </FormControl>
  )
}

export default CurrentPasswordInput