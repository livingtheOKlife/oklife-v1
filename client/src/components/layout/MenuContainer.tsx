import { useAppContext } from '../../hooks/useAppContext'
import { AbsoluteFull } from '../utils/AbsoluteFull'

const MenuContainer = () => {
  const {
    state,
  } = useAppContext()
  return state.menu && 
    <AbsoluteFull component='aside' id='menu-container' sx={{
      display: 'flex',
      flexDirection: 'column',
      animation: 'menu-pop 0.64s forwards ease-out'
    }}>MenuContainer</AbsoluteFull>
}

export default MenuContainer