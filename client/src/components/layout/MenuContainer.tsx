import { useTheme } from '@mui/material'
import { useSelector } from 'react-redux'
import { MdClose } from 'react-icons/md'
import type { AuthStateType } from '../../store'
import { useAppContext } from '../../hooks/useAppContext'
import { AbsoluteFull } from '../utils/AbsoluteFull'
import IconButton from '../shared/buttons/IconButton'
import MenuIdentity from './menu/MenuIdentity'
import MainNav from './menu/MainNav'
import SignOutButton from './menu/SignOutButton'
/**
 * Renders the application's full-screen navigation menu.
 *
 * The menu is displayed when the global menu state is active and provides
 * navigation controls through {@link MainNav}. Authenticated users are
 * additionally shown their menu identity and a sign-out control.
 *
 * The menu can be dismissed using the close button, which deactivates the
 * menu through the application context.
 *
 * @returns {JSX.Element | false} The navigation menu when active, or `false`
 * when the menu is inactive.
 *
 * @example
 * <MenuContainer />
 */
const MenuContainer = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const { state, setMenuInactive } = useAppContext()
  const { palette } = useTheme()
  return state.menu && 
    <AbsoluteFull component='aside' id='menu-container' sx={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '1rem',
      padding: '0.5rem 1rem 1rem 1rem',
      backgroundColor: palette.background.default,
      animation: 'menu-pop 0.64s forwards ease-out'
    }}>
      <IconButton onClick={() => setMenuInactive()} sx={{
        alignSelf: 'flex-end'
      }}>
        <MdClose />
      </IconButton>
      {
        userInfo && <MenuIdentity />
      }
      <MainNav />
      {
        userInfo && <SignOutButton />
      }
    </AbsoluteFull>
}

export default MenuContainer