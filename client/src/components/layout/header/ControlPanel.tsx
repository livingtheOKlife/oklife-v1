import { useMediaQuery, useTheme } from '@mui/material'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { MdMenu, MdPerson, MdSearch } from 'react-icons/md'
import type { AuthStateType } from '../../../store'
import { useGetUserQuery } from '../../../api/userApiSlice'
import { useAppContext } from '../../../hooks/useAppContext'
import { FlexCenter } from '../../utils/FlexCenter'
import { FlexBetweenCenter } from '../../utils/FlexBetweenCenter'
import ProfilePicture from '../../shared/profile/ProfilePicture'
/**
 * Renders the interactive controls displayed in the application's header.
 *
 * The control panel provides access to the global search interface, the
 * current user's profile or sign-in page, and the application's navigation
 * menu.
 *
 * When an authenticated user is available, the component retrieves the
 * latest user information through {@link useGetUserQuery} and displays
 * their profile picture. If no authenticated user exists, a generic person
 * icon is displayed instead.
 *
 * The profile control navigates to the authenticated user's profile when
 * available, or to the sign-in page otherwise.
 *
 * @returns {JSX.Element} The header control panel.
 *
 * @example
 * <ControlPanel />
 */
const ControlPanel = () => {
  const { userInfo } = useSelector((state: AuthStateType) => state.auth)
  const { setSearchActive, setMenuActive } = useAppContext()
  const { palette } = useTheme()
  const darkMode = useMediaQuery('(prefers-color-scheme: dark)')
  const { data } = useGetUserQuery( userInfo?.user._id ?? '', { skip: !userInfo })
  const user = userInfo ? (data?.user ?? userInfo.user) : undefined
  const navigate = useNavigate()
/**
 * Handles interaction with the profile control.
 *
 * Navigates authenticated users to their profile and unauthenticated
 * users to the sign-in page.
 *
 * @returns {void}
 */
  const onClick = () => {
    if (user) {
      navigate(`/profile/${user._id}`)
    } else {
      navigate('/sign-in')
    }
  }
  return (
    <FlexBetweenCenter component="ul" sx={{ gap: '6px' }}>
      <li onClick={() => setSearchActive()} style={{
        display: 'flex',
        padding: '4px',
        cursor: 'pointer'
      }}>
        <MdSearch fontSize="1.4rem" />
      </li>
      {
        user ? (
          <ProfilePicture user={user} sx={{
            height: '28px'
          }} onClick={onClick} />
        ) : (
          <FlexCenter component="li" sx={{
            height: '28px',
            aspectRatio: '1/1',
            borderRadius: '50%',
            backgroundColor: darkMode ? palette.primary.dark : palette.grey[700],
            color: darkMode ? 'rgb(0, 0, 0, 0.24)' : palette.grey[800],
            overflow: 'hidden',
            cursor: 'pointer'
          }} onClick={onClick}>
            <MdPerson fontSize="24px" />
          </FlexCenter>
        )
      }
      <li onClick={() => setMenuActive()} style={{
        display: 'flex',
        padding: '4px',
        cursor: 'pointer'
      }}>
        <MdMenu fontSize="1.4rem" />
      </li>
    </FlexBetweenCenter>
  )
}

export default ControlPanel