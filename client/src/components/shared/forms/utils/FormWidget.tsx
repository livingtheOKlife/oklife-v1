/**
 * Props accepted by the {@link FormWidget} component.
 *
 * @property {() => void} onSubmit - Callback invoked when the form is
 * submitted.
 * @property {React.ReactNode} children - Form controls and other content
 * rendered inside the form.
 */
type Props = {
  onSubmit: () => void
  children: React.ReactNode
}
/**
 * Renders a reusable form layout with consistent application-wide
 * alignment, spacing, sizing, and padding.
 *
 * The form is centered within its parent, arranged as a vertical flex
 * container, and constrained to a maximum width of `444px`. Child content
 * is centered and separated by a consistent gap.
 *
 * The component delegates form submission handling to the supplied
 * {@link Props.onSubmit} callback and renders any supplied children inside
 * the form element.
 *
 * @param {Props} props - Component props.
 * @param {() => void} props.onSubmit - Callback invoked when the form is
 * submitted.
 * @param {React.ReactNode} props.children - Form controls and other content
 * rendered inside the form.
 *
 * @returns {JSX.Element} A styled form container.
 *
 * @example
 * <FormWidget onSubmit={handleSubmit}>
 *   <input type='email' />
 *   <Button>Submit</Button>
 * </FormWidget>
 */
const FormWidget = (props: Props) => {
  return (
    <form onSubmit={props.onSubmit} style={{
      alignSelf: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '1rem',
      width: '100%',
      maxWidth: '444px',
      padding: '0 1rem 1.5rem 1rem',
    }}>
      {props.children}
    </form>
  )
}

export default FormWidget