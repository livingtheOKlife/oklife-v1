import { useTheme } from '@mui/material'

function Spinner () {
  const { palette } = useTheme()
  return (
    <div className='spinner'
      style={{
        alignSelf: 'center',
        width: 'auto',
        margin: '1rem 0'
      }}>
      <div className='spinner-background'
        style={{
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '40px',
          width: '40px',
          borderRadius: '50%',
          backgroundImage: `conic-gradient(${palette.primary.main} 0%, ${palette.background.default} 66% 100%)`,
          animation: 'rotate 1s infinite linear'
        }}>
        <div className='spinner-ball'
          style={{
            position: 'absolute',
            top: '0',
            left: 'calc(50% - 3px)',
            height: '6px',
            width: '6px',
            borderRadius: '50%',
            backgroundColor: palette.primary.main
          }}></div>
        <div className='spinner-foreground'
          style={{      
            height: 'calc(100% - 12px)',
            width: 'calc(100% - 12px)',
            borderRadius: '50%',
            backgroundColor: palette.background.default
          }}></div>
      </div>
    </div>
  )
}

export default Spinner