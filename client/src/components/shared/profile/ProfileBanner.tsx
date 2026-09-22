import { Box, useMediaQuery, useTheme } from '@mui/material'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { MdLandscape } from 'react-icons/md'
import { useAppContext } from '../../../hooks/useAppContext'
import type { AuthStateType } from '../../../store'
import { FlexCenter } from '../../utils/FlexCenter'
/**
 * User data required to render the profile banner.
 *
 * @property {string} _id - Unique identifier of the user.
 * @property {string} bannerPicture - URL of the user's banner image.
 */
type User = {
  _id: string
  bannerPicture: string
}
/**
 * Props accepted by the {@link ProfileBanner} component.
 *
 * @property {User} user - User whose banner picture is displayed.
 */
type Props = {
  user: User
}
/**
 * Renders a user's profile banner image.
 *
 * If the user does not have a banner picture, a landscape placeholder icon
 * is displayed instead. The banner uses the application's theme and
 * preferred color scheme to determine its placeholder appearance.
 *
 * Clicking the banner redirects unauthenticated users to the sign-in page.
 * For the authenticated user's own profile, clicking the banner opens the
 * upload-banner-picture modal. When viewing another user's profile,
 * clicking the banner opens the view-banner-picture modal.
 *
 * @param {Props} props - Component properties containing the user whose
 * profile banner should be displayed.
 *
 * @returns {JSX.Element} The user's profile banner with either the banner
 * image or a placeholder icon.
 */
const ProfileBanner = (props: Props) => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const { setModalActive } = useAppContext()
  const { palette } = useTheme()
  const darkMode = useMediaQuery('(prefers-color-scheme: dark)')
  const navigate = useNavigate()
/**
 * Handles clicks on the profile banner.
 *
 * Unauthenticated users are redirected to the sign-in page. If the banner
 * belongs to the authenticated user, the upload-banner-picture modal is
 * opened. Otherwise, the view-banner-picture modal is opened.
 *
 * @returns {void} Does not return a value.
 */
  const onClick = () => {
    if (!userInfo) {
      navigate('/sign-in')
    }
    if (userInfo.user._id === props.user._id) {
      setModalActive('', 'upload-banner-picture')
    } else if (userInfo.user._id !== props.user._id) {
      setModalActive('', 'view-banner-picture')
    }
  }
  return (
    <FlexCenter component='div' sx={{
      position: 'relative',
      width: '100%',
      aspectRatio: '1/0.5',
      backgroundColor: darkMode ? palette.secondary.dark : palette.grey[700],
      color: darkMode ? 'rgb(255, 255, 255, 0.08)' : palette.grey[800],
      overflow: 'hidden',
      cursor: 'pointer'
    }} onClick={onClick}>
      {
        props.user.bannerPicture === '' ? <MdLandscape fontSize='4rem' />
        : <Box component='div' sx={{
          height: '100%',
          width: '100%',
          backgroundImage: `url('${props.user.bannerPicture}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}></Box>
      }
    </FlexCenter>
  )
}

export default ProfileBanner