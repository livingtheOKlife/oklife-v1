import { Box } from '@mui/material'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import type { AuthStateType } from '../../../store'
import { useGetUserQuery } from '../../../api/userApiSlice'
import { useAppContext } from '../../../hooks/useAppContext'
import { FlexCenter } from '../../utils/FlexCenter'
import ProfilePicture from '../../shared/profile/ProfilePicture'
import ProfileName from '../../shared/profile/ProfileName'
import ProfileStats from '../../shared/profile/ProfileStats'
/**
 * Renders the authenticated user's identity within the navigation menu.
 *
 * The identity section displays the user's profile picture, username or
 * display name, and profile statistics. The profile picture is interactive
 * and navigates to the user's profile when selected, while also closing the
 * navigation menu.
 *
 * The component retrieves the latest user data through
 * {@link useGetUserQuery} and falls back to the authenticated user's
 * information stored in Redux when updated data is not yet available.
 *
 * @returns {JSX.Element} The authenticated user's identity section.
 *
 * @example
 * <MenuIdentity />
 */
const MenuIdentity = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const { setMenuInactive } = useAppContext()
  const { data } = useGetUserQuery(userInfo.user._id)
  const user = data?.user ?? userInfo?.user
  const navigate = useNavigate()
/**
 * Navigates to the authenticated user's profile and closes the navigation
 * menu.
 *
 * @returns {void}
 */
  const onClick = () => {
    navigate(`/profile/${user._id}`)
    setMenuInactive()
  }
  return (
    <Box component='div' style={{
      alignSelf: 'center',
      width: '100%',
      maxWidth: '444px'
    }}>
      <FlexCenter component='div' sx={{
        flexDirection: 'column',
      }}>
        <ProfilePicture user={user} sx={{
          height: '100px'
        }} onClick={onClick} />
        <ProfileName user={user} />
        <ProfileStats user={user} />
      </FlexCenter>
    </Box>
  )
}

export default MenuIdentity