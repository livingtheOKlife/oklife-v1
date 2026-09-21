import { useTheme } from '@mui/material'
/**
 * Props accepted by the {@link FormError} component.
 *
 * @property {React.ReactNode} children - Error message or other content
 * rendered inside the form error element.
 */
type Props = {
  children: React.ReactNode
}
/**
 * Renders a styled form validation error message.
 *
 * The component uses the active Material UI theme to display its content
 * using the theme's error color. It applies consistent horizontal padding
 * and a smaller font size so that validation feedback is visually distinct
 * from the associated form control.
 *
 * @param {Props} props - Component props.
 * @param {React.ReactNode} props.children - Validation error message or
 * other content to render.
 *
 * @returns {JSX.Element} A styled form error message.
 *
 * @example
 * <FormError>
 *   Please enter a valid username.
 * </FormError>
 *
 * @example
 * {errors.email && (
 *   <FormError>
 *     {errors.email.message}
 *   </FormError>
 * )}
 */
const FormError = (props: Props) => {
  const { palette } = useTheme()
  return (
    <span style={{
      padding: '0 1rem',
      fontSize: '0.7rem',
      color: palette.error.main
    }}>
      {props.children}
    </span>
  )
}

export default FormError