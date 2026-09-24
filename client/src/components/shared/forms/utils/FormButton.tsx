import Button from '../../buttons/Button'
/**
 * Props accepted by the {@link FormButton} component.
 *
 * @property {React.ReactNode} children - Content rendered inside the button,
 * typically the button's label and/or an icon.
 * @property {boolean} isLoading - Determines whether the button displays
 * its loading state instead of its normal content.
 */
type Props = {
  children: React.ReactNode
  isLoading: boolean
}
/**
 * Renders a standardized submit button for application forms.
 *
 * This component wraps the shared {@link Button} component and configures
 * it specifically for form submission. The button always uses the
 * `submit` button type and delegates its loading state to the supplied
 * `isLoading` prop.
 *
 * @param {Props} props - Component props.
 * @param {React.ReactNode} props.children - Content rendered inside the
 * button when it is not displaying its loading state.
 * @param {boolean} props.isLoading - Whether the button should display
 * its loading state.
 *
 * @returns {JSX.Element} A form submit button.
 *
 * @example
 * <FormButton isLoading={isSubmitting}>
 *   Sign in
 * </FormButton>
 *
 * @example
 * <FormButton isLoading={isSubmitting}>
 *   <MdLogin />
 *   <span>Sign in</span>
 * </FormButton>
 */
const FormButton = (props: Props) => {
  return (
    <Button type='submit' isLoading={props.isLoading} sx={{
      margin: '1rem 0'
    }}>
      {props.children}
    </Button>
  )
}

export default FormButton