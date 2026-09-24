import { Box, useMediaQuery, useTheme, type SxProps, type Theme } from '@mui/material'
import Spinner from '../Spinner'
/**
 * Props accepted by the {@link Button} component.
 *
 * @property {string} [type] - Determines the button's visual theme and is
 * also passed to the loading spinner. `'alert'` uses the theme's error
 * colour, `'confirm'` uses the theme's success colour, and any other value
 * uses the theme's primary colour.
 * @property {boolean} [isLoading] - Whether to replace the button with a
 * loading spinner while an asynchronous operation is in progress.
 * @property {() => void} [onClick] - Optional callback invoked when the
 * button is clicked.
 * @property {React.ReactNode} children - Content rendered inside the button
 * when it is not in the loading state.
 */
type Props = {
  type?: string
  isLoading?: boolean
  sx?: SxProps<Theme>
  onClick?: () => void
  children: React.ReactNode
}
/**
 * Renders a styled application button with optional loading behaviour.
 *
 * The button uses the active Material UI theme to determine its colours and
 * adapts its text colour according to the user's preferred colour scheme.
 * When {@link Props.isLoading} is `true`, the button is replaced by a
 * {@link Spinner} while preserving the supplied button type.
 *
 * The button is rendered as a native HTML `<button>` with a default
 * `type="submit"` attribute, making it suitable for use within forms.
 *
 * @param {Props} props - Component props.
 * @param {string} [props.type] - Visual variant used to determine the
 * button and spinner styling.
 * @param {boolean} [props.isLoading=false] - Whether to display the loading
 * spinner instead of the button.
 * @param {() => void} [props.onClick] - Callback invoked when the button is
 * clicked.
 * @param {React.ReactNode} props.children - Button content.
 *
 * @returns {JSX.Element} A styled button or loading spinner.
 *
 * @example
 * <Button>
 *   Sign In
 * </Button>
 *
 * @example
 * <Button type="confirm" onClick={handleSubmit}>
 *   Confirm
 * </Button>
 *
 * @example
 * <Button type="alert" isLoading>
 *   Delete Account
 * </Button>
 */
const Button = (props: Props) => {
  const { palette } = useTheme()
  const darkMode = useMediaQuery('(prefers-color-scheme: dark)')
  return (
    <Box component='div' sx={{
      display: 'flex',
      justifyContent: 'center',
      width: '100%',
      ...props.sx
    }}>
      {
        props.isLoading ? <Spinner type={props.type} />
        : <Box component='button' type='submit' sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0.25rem',
            width: '100%',
            minWidth: '120px',
            maxWidth: '444px',
            padding: '0.66rem 1rem',
            borderRadius: '0.25rem',
            backgroundColor: props.type === 'alert' ? palette.error.main : props.type === 'confirm' ? palette.success.main : palette.primary.main,
            color: darkMode ? palette.text.primary : palette.text.secondary,
            transition: 'all 0.08s ease-out',
            '&:hover': {
              scale: 1.02,
            }
          }} onClick={props.onClick}>
            {props.children}
          </Box>
      }
    </Box>
  )
}

export default Button