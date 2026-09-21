import { styled } from '@mui/system'
import { Box } from '@mui/material'
/**
 * Props accepted by the {@link FormControl} styled component.
 *
 * @property {string} component - HTML element or component type used as the
 * underlying rendered element.
 */
type Type = {
  component: string
}
/**
 * A styled Material UI {@link Box} intended to group and layout form
 * controls vertically.
 *
 * The component uses a column flex layout with a small gap between its
 * children and expands to fill the available width of its parent.
 *
 * The underlying rendered element can be customized through the
 * `component` prop.
 *
 * @example
 * <FormControl component='div'>
 *   <label htmlFor='email'>Email</label>
 *   <input id='email' type='email' />
 * </FormControl>
 *
 * @example
 * <FormControl component='fieldset'>
 *   <legend>Account details</legend>
 *   <input type='text' />
 * </FormControl>
 */
export const FormControl = styled(Box)<Type> ({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
  width: '100%'
})