import { styled } from '@mui/system'
import { Box } from '@mui/material'
/**
 * Props required by the {@link AbsoluteFull} component.
 *
 * @property {string} component - The underlying HTML element or component
 * rendered by MUI's `Box`.
 */
type Type = {
  component: string
}
/**
 * A styled MUI `Box` that absolutely positions itself to fill its
 * containing block.
 *
 * The component sets all four positional offsets to `0`, causing it to
 * occupy the full width and height of its nearest positioned ancestor.
 *
 * @example
 * ```tsx
 * <AbsoluteFull component='div'>
 *   Content
 * </AbsoluteFull>
 * ```
 *
 * @returns {JSX.Element} An absolutely positioned element that fills its
 * containing block.
 */
export const AbsoluteFull = styled(Box)<Type> ({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
})