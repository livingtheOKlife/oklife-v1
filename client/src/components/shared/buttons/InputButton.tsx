import { Box, useTheme, type SxProps, type Theme } from '@mui/material'
/**
 * Props accepted by the {@link InputButton} component.
 *
 * @property {SxProps<Theme>} [sx] - Optional Material UI system styles that
 * are merged with the button's default styles and can override them.
 * @property {() => void} onClick - Callback invoked when the button is
 * clicked.
 * @property {React.ReactNode} children - Content rendered inside the button,
 * typically an icon or input-related action.
 */
type Props = {
  sx?: SxProps<Theme>
  onClick: () => void
  children: React.ReactNode
}
/**
 * Renders an absolutely positioned button intended for use within an input
 * or input-like control.
 *
 * The button is positioned against its containing element and vertically
 * spans the container's height, making it suitable for actions such as
 * clearing an input, toggling visibility, or triggering another input
 * related action.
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
 * button, typically an icon or input-related control.
 *
 * @returns {JSX.Element} A styled, absolutely positioned input button.
 *
 * @example
 * <InputButton onClick={handleClear}>
 *   <MdClose />
 * </InputButton>
 *
 * @example
 * <InputButton
 *   onClick={handleToggleVisibility}
 *   sx={{ color: 'primary.main' }}
 * >
 *   <MdVisibility />
 * </InputButton>
 */
const InputButton = (props: Props) => {
  const { palette } = useTheme()
  return (
    <Box component='button' type='button' sx={{
      position: 'absolute',
      top: '0rem',
      right: '0rem',
      bottom: '0rem',
      display: 'flex',
      alignItems: 'center',
      padding: '0 0.75rem',
      fontSize: '20px',
      color: palette.grey[200],
      ...props.sx
    }} onClick={props.onClick}>
      {props.children}
    </Box>
  )
}

export default InputButton