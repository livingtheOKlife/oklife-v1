import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { FormControl } from '../utils/FormControl'
import FormLabel from '../utils/FormLabel'
import FormError from '../utils/FormError'

type FormValues = {
  surname: string
}

type Props = {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}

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