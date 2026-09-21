import { Box } from '@mui/material'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { MdSettings } from 'react-icons/md'
import type { AuthStateType } from '../../../store'
import { useAppContext } from '../../../hooks/useAppContext'
import Button from '../../shared/buttons/Button'
/**
 * Renders the application's primary navigation menu.
 *
 * Navigation options are conditionally rendered based on the user's
 * authentication state. Authenticated users are provided with an
 * Account Settings navigation option.
 *
 * Selecting a navigation option navigates to the corresponding route and
 * closes the application menu.
 *
 * @returns {JSX.Element} The application's primary navigation container.
 *
 * @example
 * <MainNav />
 */
const MainNav = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const { setMenuInactive } = useAppContext()
  const navigate = useNavigate()
/**
 * Navigates the authenticated user to their account settings page and
 * closes the navigation menu.
 *
 * @returns {void}
 */
  const onClick = () => {
    navigate(`/account-settings/${userInfo.user._id}`)
    setMenuInactive()
  }
  return (
    <Box component='nav' style={{
      alignSelf: 'center',
      height: '100%',
      width: '100%',
      maxWidth: '444px'
    }}>
      <Box component='ul'>
        {
          userInfo &&
            <Box component='li'>
              <Button onClick={onClick}>
                <MdSettings fontSize='1rem' />
                <span>Account Settings</span>
              </Button>
            </Box>
        }
      </Box>
    </Box>
  )
}

export default MainNav