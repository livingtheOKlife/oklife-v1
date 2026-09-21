import { Box, useTheme, type SxProps, type Theme } from '@mui/material'

type Props = {
  sx?: SxProps<Theme>
  onClick: () => void
  children: React.ReactNode
}

const IconButton = (props: Props) => {
  const { palette } = useTheme()
  return (
    <Box component='button' type='button' sx={{
      display: 'flex',
      padding: '0.5rem',
      fontSize: '20px',
      color: palette.text.primary,
      ...props.sx
    }} onClick={props.onClick}>
      {props.children}
    </Box>
  )
}

export default IconButton