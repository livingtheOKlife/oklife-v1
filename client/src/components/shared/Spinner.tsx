import { Box, useTheme } from '@mui/material'
import { FlexCenter } from '../utils/FlexCenter'

type Props = {
  type?: string
}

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