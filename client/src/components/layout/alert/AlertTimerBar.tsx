import { Box, useTheme } from '@mui/material'
/**
 * Props accepted by the {@link AlertTimerBar} component.
 *
 * @property {string} type - Alert type used to determine the timer bar's
 * colour. The value `'error'` uses the theme's error colour; all other
 * values use the theme's success colour.
 */
type Props = {
  type: string
}
/**
 * Renders a visual countdown bar for an active alert.
 *
 * The timer bar is positioned along the bottom of its containing alert and
 * uses a CSS animation to progressively drain its width over three seconds.
 * The animation is delayed by 320 milliseconds to align with the alert's
 * display and entrance animation.
 *
 * The bar's colour is determined by the supplied alert type and uses the
 * corresponding colour from the active Material UI theme.
 *
 * @param {Props} props - Component props.
 * @param {string} props.type - Alert type used to determine the timer bar
 * colour.
 *
 * @returns {JSX.Element} A timer bar indicating the remaining alert duration.
 *
 * @example
 * <AlertTimerBar type="success" />
 *
 * @example
 * <AlertTimerBar type="error" />
 */
function AlertTimerBar(props: Props) {
  const { palette } = useTheme()
  return (
    <Box component='div' style={{
      position: 'absolute',
      bottom: '0',
      left: '0',
      right: '0',
      width: '100%',
      height: '0.5rem',
      backgroundColor: 'rgb(0, 0, 0, 0.08)'
    }}>
      <Box component='div' style={{
        height: '100%',
        backgroundColor: props.type === 'error' ? palette.error.main : palette.success.main,
        animation: 'progress-bar-drain 3s forwards linear',
        animationDelay: '0.32s'
      }}></Box>
    </Box>
  )
}

export default AlertTimerBar