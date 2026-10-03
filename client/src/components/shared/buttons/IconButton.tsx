import { Box, useMediaQuery, useTheme, type SxProps, type Theme } from '@mui/material'
/**
 * Props accepted by the {@link IconButton} component.
 *
 * @property {SxProps<Theme>} [sx] - Optional Material UI system styles that
 * are merged with the button's default styles.
 * @property {() => void} onClick - Callback invoked when the button is
 * clicked.
 * @property {React.ReactNode} children - Content rendered inside the button,
 * typically an icon.
 */
type Props = {
  sx?: SxProps<Theme>
  type?: 'button'
  onClick: () => void
  children: React.ReactNode
}
/**
 * Renders a compact button intended primarily for icon-based interactions.
 *
 * The component renders a native HTML `<button>` with `type="button"` to
 * prevent it from submitting a form when used inside a form element.
 *
 * Default styling uses the active Material UI theme and can be extended or
 * overridden through the {@link Props.sx} prop. Custom styles are applied
 * after the component's defaults, allowing callers to override them.
 *
 * @param {Props} props - Component props.
 * @param {SxProps<Theme>} [props.sx] - Optional Material UI system styles
 * that override or extend the default button styles.
 * @param {() => void} props.onClick - Callback invoked when the button is
 * clicked.
 * @param {React.ReactNode} props.children - Content rendered inside the
 * button, typically an icon.
 *
 * @returns {JSX.Element} A styled icon button.
 *
 * @example
 * <IconButton onClick={handleClose}>
 *   <MdClose />
 * </IconButton>
 *
 * @example
 * <IconButton
 *   onClick={handleMenu}
 *   sx={{ color: 'primary.main' }}
 * >
 *   <MdMenu />
 * </IconButton>
 */
const IconButton = (props: Props) => {
  const { palette } = useTheme()
  const darkMode = useMediaQuery('(prefers-color-scheme: dark')
  return (
    <Box component='button' type={props.type} sx={{
      display: 'flex',
      padding: '0.5rem',
      border: darkMode ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid rgba(0, 0, 0, 0.06)',
      borderRadius: '4px',
      fontSize: '18px',
      color: palette.text.primary,
      ...props.sx
    }} onClick={props.onClick}>
      {props.children}
    </Box>
  )
}

export default IconButton