import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { FormControl } from '../utils/FormControl'
import FormLabel from '../utils/FormLabel'
import FormError from '../utils/FormError'

type FormValues = {
  firstName: string
}

type Props = {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}

const FirstNameInput = (props: Props) => {
  return (
    <FormControl component='div'>
      <FormLabel>First Name</FormLabel>
      <input type='text' placeholder='Choose a firstName' {
        ...props.register('firstName', {
          required: { value: true, message: 'Please enter a firstName' },
          minLength: { value: 2, message: 'First name must be at least 1 character' },
          maxLength: { value: 16, message: 'First name must be no more than 16 characters' },
          pattern: {
            value: /^[a-zA-Z ]{2,30}$/,
            message: 'First names must contain at least one letter, and can only contain letters',
          },
        })
      } />
      {
        props.errors.firstName && <FormError>{props.errors.firstName.message}</FormError>
      }
    </FormControl>
  )
}

export default FirstNameInput