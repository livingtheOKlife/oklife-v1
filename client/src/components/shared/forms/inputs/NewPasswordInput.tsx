import { Box } from '@mui/material'
import { useState } from 'react'
import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { MdVisibility, MdVisibilityOff } from 'react-icons/md'
import { FormControl } from '../utils/FormControl'
import FormLabel from '../utils/FormLabel'
import InputButton from '../../buttons/InputButton'
import FormError from '../utils/FormError'
/**
 * Form values managed by the {@link NewPasswordInput} component.
 *
 * @property {string} newPassword - New password entered by the user.
 */
type FormValues = {
  newPassword: string
}
/**
 * Props accepted by the {@link NewPasswordInput} component.
 *
 * @property {UseFormRegister<FormValues>} register - React Hook Form
 * registration function used to register the new-password input and apply
 * its validation rules.
 * @property {FieldErrors<FormValues>} errors - React Hook Form validation
 * errors used to determine whether a new-password validation error should
 * be displayed.
 */
type Props = {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}
/**
 * Renders a new-password input with validation, password visibility
 * toggling, and validation error feedback.
 *
 * The component integrates with React Hook Form through the supplied
 * `register` function. The new password is required to be between 6 and
 * 50 characters, must not contain whitespace, and must contain at least
 * one uppercase letter, one lowercase letter, one number, and one special
 * character.
 *
 * Password visibility can be toggled using the adjacent {@link InputButton}.
 * When visibility is enabled, the input is rendered as a text field;
 * otherwise, it uses the browser's password input type.
 *
 * Validation errors supplied by React Hook Form are rendered using the
 * {@link FormError} component.
 *
 * @param {Props} props - Component props.
 * @param {UseFormRegister<FormValues>} props.register - React Hook Form
 * registration function for the `newPassword` field.
 * @param {FieldErrors<FormValues>} props.errors - Validation errors returned
 * by React Hook Form.
 *
 * @returns {JSX.Element} A new-password input with visibility controls and
 * validation feedback.
 *
 * @example
 * const {
 *   register,
 *   formState: { errors },
 * } = useForm<FormValues>()
 *
 * <NewPasswordInput
 *   register={register}
 *   errors={errors}
 * />
 */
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