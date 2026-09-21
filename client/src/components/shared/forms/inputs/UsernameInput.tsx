import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { FormControl } from '../utils/FormControl'
import FormLabel from '../utils/FormLabel'
import FormError from '../utils/FormError'
/**
 * Form values managed by the {@link UsernameInput} component.
 *
 * @property {string} username - Username entered by the user.
 */
type FormValues = {
  username: string
}
/**
 * Props accepted by the {@link UsernameInput} component.
 *
 * @property {UseFormRegister<FormValues>} register - React Hook Form
 * registration function used to register the username input and apply its
 * validation rules.
 * @property {FieldErrors<FormValues>} errors - React Hook Form validation
 * errors used to determine whether a username error should be displayed.
 */
type Props = {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}
/**
 * Renders a controlled username form field with validation and error
 * feedback.
 *
 * The component integrates with React Hook Form through the supplied
 * `register` function and applies validation rules requiring a username
 * between 2 and 16 characters. Usernames must contain at least one letter
 * and may otherwise contain letters, numbers, underscores, periods, and
 * hyphens.
 *
 * When validation fails, the corresponding error message from React Hook
 * Form is rendered using the {@link FormError} component.
 *
 * @param {Props} props - Component props.
 * @param {UseFormRegister<FormValues>} props.register - React Hook Form
 * registration function for the username field.
 * @param {FieldErrors<FormValues>} props.errors - Validation errors returned
 * by React Hook Form.
 *
 * @returns {JSX.Element} A username input field with its label and any
 * associated validation error.
 *
 * @example
 * const {
 *   register,
 *   formState: { errors },
 * } = useForm<FormValues>()
 *
 * <UsernameInput
 *   register={register}
 *   errors={errors}
 * />
 */
const UsernameInput = (props: Props) => {
  return (
    <FormControl component='div'>
      <FormLabel>Username</FormLabel>
      <input type='text' placeholder='Choose a username' {
        ...props.register('username', {
          required: { value: true, message: 'Please enter a username' },
          minLength: { value: 2, message: 'Username must be at least 2 characters' },
          maxLength: { value: 16, message: 'Username must be no more than 16 characters' },
          pattern: {
            value: /^(?=[\w.-])(?:[\d_.-]*[a-zA-Z])[\w.-]*$/,
            message: 'Usernames must contain at least one letter, and can only contain letters, numbers, and _ . -',
          },
        })
      } />
      {
        props.errors.username && <FormError>{props.errors.username.message}</FormError>
      }
    </FormControl>
  )
}

export default UsernameInput