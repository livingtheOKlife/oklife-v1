import { Box } from '@mui/material'
import { useState } from 'react'
import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { MdVisibility, MdVisibilityOff } from 'react-icons/md'
import { FormControl } from '../utils/FormControl'
import FormLabel from '../utils/FormLabel'
import InputButton from '../../buttons/InputButton'
import FormError from '../utils/FormError'
/**
 * Form values managed by the confirm-new-password input.
 *
 * @property {string} confirmNewPassword - The new password entered by the
 * user a second time to confirm the intended password.
 */
type FormValues = {
  confirmNewPassword: string
}
/**
 * Props accepted by the {@link ConfirmNewPassword} component.
 *
 * @property {UseFormRegister<FormValues>} register - React Hook Form's
 * registration function used to register the confirm-new-password field and
 * apply its validation rules.
 * @property {FieldErrors<FormValues>} errors - Validation errors generated
 * by React Hook Form for the confirm-new-password field.
 */
type Props = {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}
/**
 * Renders a confirm-new-password form field with required-field validation,
 * password visibility control, and validation error feedback.
 *
 * The component registers the `confirmNewPassword` field with React Hook Form
 * and requires the user to provide a value before the form can be submitted.
 *
 * The entered password is masked by default and can be toggled between
 * password and plain-text visibility using the adjacent {@link InputButton}.
 *
 * Validation errors supplied by React Hook Form are displayed beneath the
 * input through {@link FormError}.
 *
 * @param {Props} props - Component properties.
 * @param {UseFormRegister<FormValues>} props.register - React Hook Form
 * registration function for the confirm-new-password field.
 * @param {FieldErrors<FormValues>} props.errors - React Hook Form validation
 * errors used to display feedback for the confirm-new-password field.
 *
 * @returns {JSX.Element} A form control containing the confirm-new-password
 * input, visibility toggle, and optional validation error message.
 */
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