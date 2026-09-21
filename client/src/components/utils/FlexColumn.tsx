import { styled } from '@mui/system'
import { Box } from '@mui/material'
/**
 * Props required by the {@link FlexColumn} component.
 *
 * @property {string} component - The underlying HTML element or component
 * rendered by MUI's `Box`.
 */
type Type = {
  component: string
}
/**
 * A styled MUI `Box` that uses flexbox to arrange its children vertically.
 *
 * The component sets the flex direction to `column`, causing its children
 * to be laid out from top to bottom.
 *
 * Additional styles can be supplied through MUI's `sx` prop and will
 * override the component's default styles where applicable.
 *
 * @example
 * ```tsx
 * <FlexColumn component='div'>
 *   <span>First item</span>
 *   <span>Second item</span>
 * </FlexColumn>
 * ```
 *
 * @returns {JSX.Element} A flex container with its children arranged
 * vertically.
 */
export const FlexColumn = styled(Box)<Type> ({
  display: 'flex',
  flexDirection: 'column'
})