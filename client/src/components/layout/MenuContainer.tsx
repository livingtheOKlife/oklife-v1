import { useTheme } from '@mui/material'
import { useAppContext } from '../../hooks/useAppContext'
import { AbsoluteFull } from '../utils/AbsoluteFull'
import MainNav from './menu/MainNav'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useSignOutMutation } from '../../api/authApiSlice'
import { clearCredentials } from '../../api/authSlice'
import type { AuthStateType } from '../../store'
import CloseMenuButton from './menu/CloseMenuButton'
import SignOutButton from './menu/SignOutButton'
import Spinner from '../shared/Spinner'

const MenuContainer = () => {
  const { palette } = useTheme()
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const {
    state,
    setMenuInactive,
    setAlertActive
  } = useAppContext()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [ signOut, { isLoading } ] = useSignOutMutation()
  const signOutHandler = async () => {
    try {
      await signOut().unwrap()
      dispatch(clearCredentials())
      setMenuInactive()
      setAlertActive('Ciao for now!', 'success')
      navigate('/')
    } catch (error) {
      setAlertActive(`Logout failed - ${error}`, 'error')
    }
  }
  return state.menu && 
    <AbsoluteFull component='aside' id='menu-container' sx={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: '1rem',
      padding: '0.5rem 1rem 1rem 1rem',
      backgroundColor: palette.background.default,
      animation: 'menu-pop 0.64s forwards ease-out'
    }}>
      <CloseMenuButton onClick={() => setMenuInactive()} />
      <MainNav />
      {
        isLoading ? <Spinner /> : userInfo && <SignOutButton onClick={signOutHandler} />
      }
    </AbsoluteFull>
}

export default MenuContainer