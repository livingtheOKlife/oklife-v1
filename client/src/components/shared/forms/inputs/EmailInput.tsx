import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { FormControl } from '../utils/FormControl'
import FormLabel from '../utils/FormLabel'
import FormError from '../utils/FormError'

type FormValues = {
  email: string
}

type Props = {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}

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