import { styled } from '@mui/system'
import { Box } from '@mui/material'
/**
 * Props required by the {@link FlexBetweenCenter} component.
 *
 * @property {string} component - The underlying HTML element or component
 * rendered by MUI's `Box`.
 */
type Type = {
  component: string
}
/**
 * A styled MUI `Box` that uses flexbox to arrange its children horizontally,
 * with equal space distributed between them and vertical center alignment.
 *
 * @example
 * ```tsx
 * <FlexBetweenCenter component='div'>
 *   <span>Left content</span>
 *   <span>Right content</span>
 * </FlexBetweenCenter>
 * ```
 *
 * @returns {JSX.Element} A flex container with space-between justification
 * and centered items.
 */
export const FlexBetweenCenter = styled(Box)<Type> ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
})