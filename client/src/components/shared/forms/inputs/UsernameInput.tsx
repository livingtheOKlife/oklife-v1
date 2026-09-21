import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import { FormControl } from '../utils/FormControl'
import FormLabel from '../utils/FormLabel'
import FormError from '../utils/FormError'

type FormValues = {
  username: string
}

type Props = {
  register: UseFormRegister<FormValues>
  errors: FieldErrors<FormValues>
}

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