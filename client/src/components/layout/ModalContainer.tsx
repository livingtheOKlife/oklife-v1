import { useAppContext } from '../../hooks/useAppContext'
import { AbsoluteFull } from '../utils/AbsoluteFull'

const ModalContainer = () => {
  const {
    state,
  } = useAppContext()
  return state.modal && 
    <AbsoluteFull component='aside' id='modal-container' sx={{
      padding: '1.5rem',
      animation: 'fade-in 0.08s forwards ease-in-out'
    }}>ModalContainer</AbsoluteFull>
}

export default ModalContainer