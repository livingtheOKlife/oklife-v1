import { Box, useTheme } from '@mui/material'
import { MdErrorOutline, MdCheckCircleOutline, MdClose } from 'react-icons/md'
import { useAppContext } from '../../hooks/useAppContext'
import IconButton from '../shared/buttons/IconButton'
import AlertTimerBar from './alert/AlertTimerBar'
/**
 * Renders the application's global alert notification.
 *
 * The alert is displayed only when an active alert exists in the application
 * context. Its appearance and icon are determined by the alert type, with
 * separate visual treatments for error and success alerts.
 *
 * The alert automatically animates out over 3.64 seconds and can also be
 * dismissed immediately by the user using the close button.
 *
 * The component also renders {@link AlertTimerBar} to visually indicate the
 * alert's remaining display duration.
 *
 * @returns {JSX.Element | false} The alert container when an alert is active,
 * or `false` when no alert is currently available.
 *
 * @example
 * <AlertContainer />
 */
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
      <IconButton onClick={() => setAlertInactive()}>
        <MdClose />
      </IconButton>
      <AlertTimerBar type={state.alert.type === 'error' ? 'error' : 'success'} />
    </Box>
}

export default AlertContainer