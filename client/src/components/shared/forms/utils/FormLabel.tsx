import { Box } from '@mui/material'
/**
 * Props accepted by the {@link FormLabel} component.
 *
 * @property {React.ReactNode} children - Label content rendered inside the
 * form label.
 */
type Props = {
  children: React.ReactNode
}
/**
 * Renders a reusable form label with consistent horizontal padding.
 *
 * The component uses Material UI's {@link Box} component while rendering
 * it as a native `<label>` element, allowing it to be used as an accessible
 * label for form controls.
 *
 * The label content is supplied through the `children` prop and can contain
 * text, icons, or other React nodes.
 *
 * @param {Props} props - Component props.
 * @param {React.ReactNode} props.children - Content rendered inside the
 * label element.
 *
 * @returns {JSX.Element} A styled form label element.
 *
 * @example
 * <FormLabel>
 *   Email address
 * </FormLabel>
 *
 * @example
 * <FormLabel>
 *   <span>Username</span>
 * </FormLabel>
 */
const FormLabel = (props: Props) => {
  return (
    <Box component='label' style={{
      padding: '0 1rem'
    }}>
      {props.children}
    </Box>
  )
}

export default FormLabel