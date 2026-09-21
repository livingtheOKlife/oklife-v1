import { Box, useMediaQuery, useTheme } from '@mui/material'
import Spinner from '../Spinner'

type Props = {
  type?: string
  isLoading?: boolean
  onClick?: () => void
  children: React.ReactNode
}

const Button = (props: Props) => {
  const { palette } = useTheme()
  const darkMode = useMediaQuery('(prefers-color-scheme: dark)')
  return (
    <Box component='div' style={{
      display: 'flex',
      justifyContent: 'center',
      width: '100%'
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