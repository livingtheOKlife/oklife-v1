import { Box, useTheme } from '@mui/material'
import { useAppContext } from '../../hooks/useAppContext'
import { MdErrorOutline, MdCheckCircleOutline, MdClose } from 'react-icons/md'
import AlertTimerBar from './alert/AlertTimerBar'

const AlertContainer = () => {
  const {
    state,
    setAlertInactive
  } = useAppContext()
  const { palette } = useTheme()
  return state.alert !== null &&
    <Box component='aside' id='alert-container' className={state.alert.type === 'error' ? 'error' : state.alert.type === 'success' ? 'success' : ''} style={{
      position:'absolute',
      top:'1rem',
      alignSelf:'center',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      maxWidth:'80%',
      padding: '0.5rem 0.5rem 1rem 0.5rem',
      backgroundColor: palette.background.default,
      boxShadow:'rgba(53, 62, 65, 0.16) 0px 7px 29px 0px',
      animation: 'toast-pop 3.64s forwards ease-out'
    }}>
      {
        state.alert.type === 'error' && <MdErrorOutline style={{
          margin: '0.25rem',
          fontSize: '22px',
          minWidth: '22px',
          color: palette.error.main
        }} />
      }
      {
        state.alert.type === 'success' && <MdCheckCircleOutline style={{
          margin: '0.25rem',
          fontSize: '22px',
          minWidth: '22px',
          color: palette.success.main
        }} />
      }
      <span  style={{
        fontSize: '10px'
      }}>{state.alert.message}</span>
      <button  style={{
        display: 'flex',
        padding: '0.5rem'
      }} onClick={() => setAlertInactive()}>
        <MdClose style={{ fontSize: '14px', color: palette.text.primary }} />
      </button>
      <AlertTimerBar type={state.alert.type === 'error' ? 'error' : 'success'} />
    </Box>
}

export default AlertContainer