import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { FormControl } from '../utils/FormControl'
import FormLabel from '../utils/FormLabel'
import FormError from '../utils/FormError'
/**
 * Form values managed by the {@link FirstNameInput} component.
 *
 * @property {string} surname - Surname entered by the user.
 */
type FormValues = {
  surname: string
}
/**
 * Props accepted by the {@link FirstNameInput} component.
 *
 * @property {UseFormRegister<FormValues>} register - React Hook Form
 * registration function used to register the surname input and apply its
 * validation rules.
 * @property {FieldErrors<FormValues>} errors - React Hook Form validation
 * errors used to determine whether a surname error should be displayed.
 */
type Props = {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}
/**
 * Renders a surname form field with React Hook Form validation and
 * validation error feedback.
 *
 * The input is registered with React Hook Form and requires a surname
 * between 2 and 16 characters. The validation pattern restricts the value
 * to alphabetic characters and spaces.
 *
 * When validation fails, the corresponding React Hook Form error message
 * is rendered using the {@link FormError} component.
 *
 * @param {Props} props - Component props.
 * @param {UseFormRegister<FormValues>} props.register - React Hook Form
 * registration function for the `surname` field.
 * @param {FieldErrors<FormValues>} props.errors - Validation errors returned
 * by React Hook Form.
 *
 * @returns {JSX.Element} A surname input field with its label and any
 * associated validation error.
 *
 * @example
 * const {
 *   register,
 *   formState: { errors },
 * } = useForm<FormValues>()
 *
 * <FirstNameInput
 *   register={register}
 *   errors={errors}
 * />
 */
const FirstNameInput = (props: Props) => {
  return (
    <FormControl component='div'>
      <FormLabel>Surname</FormLabel>
      <input type='text' placeholder='Choose a surname' {
        ...props.register('surname', {
          required: { value: true, message: 'Please enter a surname' },
          minLength: { value: 2, message: 'Surname must be at least 1 characters' },
          maxLength: { value: 16, message: 'Surname must be no more than 16 characters' },
          pattern: {
            value: /^[a-zA-Z ]{2,30}$/,
            message: 'Surnames must contain at least one letter, and can only contain letters',
          },
        })
      } />
      {
        props.errors.surname && <FormError>{props.errors.surname.message}</FormError>
      }
    </FormControl>
  )
}

export default FirstNameInput