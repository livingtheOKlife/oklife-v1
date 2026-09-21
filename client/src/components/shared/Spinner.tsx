import { Box, useTheme } from '@mui/material'
import { FlexCenter } from '../utils/FlexCenter'
/**
 * Props for the {@link Spinner} component.
 *
 * @property {string} [type] - Determines the spinner's semantic color.
 * Uses the theme's error color when set to `"alert"`, the success color
 * when set to `"confirm"`, and the primary color by default.
 */
type Props = {
  type?: string
}
/**
 * Renders an animated circular loading spinner.
 *
 * The spinner uses the application's MUI theme colors and changes its
 * appearance based on the supplied `type` prop. The animation is created
 * using a conic gradient and CSS rotation, with an inner foreground element
 * creating the circular spinner effect.
 *
 * @param {Props} props - Component properties.
 * @param {string} [props.type] - Determines the spinner color:
 * `"alert"` uses the theme's error color, `"confirm"` uses the theme's
 * success color, and any other value or an omitted value uses the
 * theme's primary color.
 *
 * @returns {JSX.Element} An animated circular loading spinner.
 */
function Spinner (props: Props) {
  const { palette } = useTheme()
  return (
    <Box component='div' style={{
      alignSelf: 'center',
      width: 'auto'
    }}>
      <FlexCenter component='div' sx={{
        position: 'relative',
        height: '40px',
        width: '40px',
        borderRadius: '50%',
        backgroundImage: `conic-gradient(${props.type === 'alert' ? palette.error.main : props.type === 'confirm' ? palette.success.main : palette.primary.main} 0%, ${palette.background.default} 66% 100%)`,
        animation: 'rotate 1s infinite linear'
      }}>
        <div className='spinner-ball' style={{
          position: 'absolute',
          top: '0',
          left: 'calc(50% - 3px)',
          height: '6px',
          width: '6px',
          borderRadius: '50%',
          backgroundColor: props.type === 'alert' ? palette.error.main : props.type === 'confirm' ? palette.success.main : palette.primary.main
        }}></div>
        <div className='spinner-foreground' style={{      
          height: 'calc(100% - 12px)',
          width: 'calc(100% - 12px)',
          borderRadius: '50%',
          backgroundColor: palette.background.default
        }}></div>
      </FlexCenter>
    </Box>
  )
}

export default Spinner