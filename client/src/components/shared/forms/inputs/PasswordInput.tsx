import { Box } from '@mui/material'
import { useState } from 'react'
import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { MdVisibility, MdVisibilityOff } from 'react-icons/md'
import { FormControl } from '../utils/FormControl'
import FormLabel from '../utils/FormLabel'
import InputButton from '../../buttons/InputButton'
import FormError from '../utils/FormError'
/**
 * Form values managed by the {@link PasswordInput} component.
 *
 * @property {string} password - Password entered by the user.
 */
type FormValues = {
  password: string
}
/**
 * Props accepted by the {@link PasswordInput} component.
 *
 * @property {UseFormRegister<FormValues>} register - React Hook Form
 * registration function used to register the password input and apply its
 * validation rules.
 * @property {FieldErrors<FormValues>} errors - React Hook Form validation
 * errors used to determine whether a password validation error should be
 * displayed.
 */
type Props = {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}
/**
 * Renders a password input with validation, visibility toggling, and error
 * feedback.
 *
 * The component integrates with React Hook Form through the supplied
 * `register` function. Passwords are required to be between 6 and 50
 * characters, must not contain whitespace, and must contain at least one
 * uppercase letter, one lowercase letter, one number, and one special
 * character.
 *
 * The password visibility can be toggled using the adjacent
 * {@link InputButton}. When visibility is enabled, the input is rendered as
 * a text field; otherwise, it uses the browser's password input type.
 *
 * Validation errors supplied by React Hook Form are displayed using the
 * {@link FormError} component.
 *
 * @param {Props} props - Component props.
 * @param {UseFormRegister<FormValues>} props.register - React Hook Form
 * registration function for the `password` field.
 * @param {FieldErrors<FormValues>} props.errors - Validation errors returned
 * by React Hook Form.
 *
 * @returns {JSX.Element} A password input with visibility controls and
 * validation feedback.
 *
 * @example
 * const {
 *   register,
 *   formState: { errors },
 * } = useForm<FormValues>()
 *
 * <PasswordInput
 *   register={register}
 *   errors={errors}
 * />
 */
const PasswordInput = (props: Props) => {
  const [ showPassword, setShowPassword ] = useState(false)
  return (
    <FormControl component='div'>
        <FormLabel>Password</FormLabel>
        <Box component='div' style={{
          position: 'relative',
          width: '100%'
        }}>
          <input type={showPassword ? 'text' : 'password'} placeholder='Choose a password' {
            ...props.register('password', {
              required: { value: true, message: 'Please enter a password' },
              minLength: { value: 6, message: 'Password must be at least 6 characters' },
              maxLength: { value: 50, message: 'Password must be no more than 50 characters' },
              pattern: {
                value: /^(?!.*\s)(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[~`!@#$%^&*()--+={}[\]|\\:;''<>,.?/_₹])/,
                message: 'Passwords must contain at least one uppercase, and one lowercase letter, one number, and one special character.'
              }
            })
          } />
          <InputButton onClick={() => setShowPassword(!showPassword)}>
            {
              showPassword ? <MdVisibilityOff /> : <MdVisibility />
            }
          </InputButton>
        </Box>
        {
          props.errors.password && <FormError>{props.errors.password.message}</FormError>
        }
      </FormControl>
  )
}

export default PasswordInput