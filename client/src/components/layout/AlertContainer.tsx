import { Box } from '@mui/material'
import { useAppContext } from '../../hooks/useAppContext'
import { MdErrorOutline, MdCheckCircleOutline, MdClose } from 'react-icons/md'

const AlertContainer = () => {
  const {
    state,
    setAlertInactive
  } = useAppContext()
  return state.alert !== null &&
    <Box component='aside' id='alert-container' className={state.alert.type === 'error' ? 'error' : state.alert.type === 'success' ? 'success' : ''} style={{
      position:'absolute',
      top:'1rem',
      alignSelf:'center',
      maxWidth:'80%',
      boxShadow:'rgba(53, 62, 65, 0.16) 0px 7px 29px 0px',
      animation: 'toast-pop 3.64s forwards ease-out'
    }}>{state.alert.type === 'error' && <MdErrorOutline className='alert-icon' style={{ fontSize: '22px', minWidth: '22px' }} />}
      {state.alert.type === 'success' && <MdCheckCircleOutline className='alert-icon' style={{ fontSize: '22px', minWidth: '22px' }} />}
      <span className='alert-text' style={{ fontSize: '10px', textAlign: 'center' }}>{state.alert.message}</span>
      <button className='alert-btn' onClick={() => setAlertInactive()}>
        <MdClose style={{ fontSize: '14px' }} />
      </button>
      <div className="alert-progress-bg">
        <div className="alert-progress-bar"></div>
      </div></Box>
}

export default AlertContainer