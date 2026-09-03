import { Box, useTheme } from '@mui/material'

type Props = {
  type: string
}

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