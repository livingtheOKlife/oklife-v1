import { Box, useTheme, type SxProps, type Theme } from '@mui/material'

type Props = {
  sx?: SxProps<Theme>
  onClick: () => void
  children: React.ReactNode
}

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