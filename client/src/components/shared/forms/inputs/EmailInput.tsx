import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { FormControl } from '../utils/FormControl'
import FormLabel from '../utils/FormLabel'
import FormError from '../utils/FormError'
/**
 * Form values managed by the {@link EmailInput} component.
 *
 * @property {string} email - Email address entered by the user.
 */
type FormValues = {
  email: string
}
/**
 * Props accepted by the {@link EmailInput} component.
 *
 * @property {UseFormRegister<FormValues>} register - React Hook Form
 * registration function used to register the email input and apply its
 * validation rules.
 * @property {FieldErrors<FormValues>} errors - React Hook Form validation
 * errors used to determine whether an email validation error should be
 * displayed.
 */
type Props = {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}
/**
 * Renders an email input with React Hook Form validation and validation
 * error feedback.
 *
 * The input uses the native `email` input type and is registered with
 * React Hook Form through the supplied `register` function. An email
 * address is required and must match the component's email validation
 * pattern.
 *
 * When validation fails, the corresponding React Hook Form error message
 * is rendered using the {@link FormError} component.
 *
 * @param {Props} props - Component props.
 * @param {UseFormRegister<FormValues>} props.register - React Hook Form
 * registration function for the `email` field.
 * @param {FieldErrors<FormValues>} props.errors - Validation errors returned
 * by React Hook Form.
 *
 * @returns {JSX.Element} An email input field with its label and any
 * associated validation error.
 *
 * @example
 * const {
 *   register,
 *   formState: { errors },
 * } = useForm<FormValues>()
 *
 * <EmailInput
 *   register={register}
 *   errors={errors}
 * />
 */
const EmailInput = (props: Props) => {
  return (
    <FormControl component='div'>
      <FormLabel>Email</FormLabel>
      <input type='email' placeholder='Enter your email address' {
        ...props.register('email', {
          required: {
            value: true,
            message: 'Please enter your email address'
          },
          pattern: {
            value: /\S+@\S+\.\S+/,
            message: 'Please enter a valid email address',
          },
        })
      } />
      {
        props.errors.email && <FormError>{props.errors.email.message}</FormError>
      }
    </FormControl>
  )
}

export default EmailInput