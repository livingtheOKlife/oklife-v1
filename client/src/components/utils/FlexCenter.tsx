import { styled } from '@mui/system'
import { Box } from '@mui/material'
/**
 * Props required by the {@link FlexCenter} component.
 *
 * @property {string} component - The underlying HTML element or component
 * rendered by MUI's `Box`.
 */
type Type = {
  component: string
}
/**
 * A styled MUI `Box` that uses flexbox to center its children both
 * horizontally and vertically.
 *
 * Additional styles can be supplied through MUI's `sx` prop and will
 * override the component's default styles where applicable.
 *
 * @example
 * ```tsx
 * <FlexCenter component='div'>
 *   <span>Centered content</span>
 * </FlexCenter>
 * ```
 *
 * @returns {JSX.Element} A flex container with horizontally and vertically
 * centered children.
 */
export const FlexCenter = styled(Box)<Type> ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
})