import { useTheme } from '@mui/material'
import { useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import type { AuthStateType } from '../../../store'
import { useAppContext } from '../../../hooks/useAppContext'
import { FlexColumn } from '../../utils/FlexColumn'
import ProfilePicture from './ProfilePicture'
import ProfileBanner from './ProfileBanner'
import ProfileName from './ProfileName'
import ProfileStats from './ProfileStats'
import ProfileControlBar from './ProfileControlBar'
/**
 * Represents the user data required to render the profile identity section.
 *
 * @property {string} _id - Unique identifier of the user.
 * @property {string} firstName - User's first name.
 * @property {string} surname - User's surname.
 * @property {string} username - User's unique username.
 * @property {boolean} isEmailVerified - Indicates whether the user's email
 * address has been verified.
 * @property {string} profilePicture - URL of the user's profile picture.
 * An empty string indicates that no profile picture has been set.
 * @property {string} bannerPicture - URL of the user's banner picture.
 * An empty string indicates that no banner picture has been set.
 * @property {string[]} followers - IDs of users following this user.
 * @property {string[]} following - IDs of users this user is following.
 * @property {string[]} blockedList - IDs of users blocked by this user.
 */
type User = {
  _id: string
  firstName: string
  surname: string
  username: string
  isEmailVerified: boolean
  profilePicture: string
  bannerPicture: string
  followers: string[]
  following: string[]
  blockedList: string[]
}
/**
 * Props accepted by the {@link ProfileIdentity} component.
 *
 * @property {User} user - User data used to populate the profile identity
 * section.
 */
type Props = {
  user: User
}
/**
 * Renders the identity section of a user's profile.
 *
 * The profile identity section contains the user's banner, profile picture,
 * name, profile statistics, and follow/block controls when viewing another
 * user's profile.
 *
 * The profile picture click behaviour depends on the authenticated user:
 * authenticated users can upload their own profile picture or view another
 * user's profile picture. Unauthenticated users are redirected to the
 * sign-in page.
 *
 * The follow and block controls are hidden when the authenticated user is
 * viewing their own profile.
 *
 * @param {Props} props - Component properties.
 * @returns {JSX.Element} The profile identity section containing the user's
 * banner, profile picture, name, statistics, and applicable controls.
 */
const ProfileIdentity = (props: Props) => {
  const { userInfo } = useSelector((state: AuthStateType) => state.auth)
  const { userId } = useParams()
  const { setModalActive } = useAppContext()
  const navigate = useNavigate()
  const { palette } = useTheme()
/**
 * Handles clicks on the user's profile picture.
 *
 * Unauthenticated users are redirected to the sign-in page. When the
 * authenticated user owns the profile, the profile-picture upload modal is
 * opened. Otherwise, the profile-picture viewing modal is opened.
 *
 * @returns {void} Does not return a value.
 */
  const onClick = () => {
    if (!userInfo) {
      navigate('/sign-in')
    }
    if (userInfo.user._id === userId) {
      setModalActive('', 'upload-profile-picture')
    } else if (userInfo.user._id !== userId) {
      setModalActive('', 'view-profile-picture')
    }
  }
  return (
    <FlexColumn component='div' sx={{
      alignSelf: 'center',
      alignItems: 'center',
      width: '100%',
      maxWidth: '444px'
    }}>
      <ProfileBanner user={props.user} />
      <ProfilePicture user={props.user} sx={{
        position: 'relative',
        top: '-54px',
        height: '108px',
        border: `4px solid ${palette.background.default}`,
        marginBottom: '-54px'
      }} onClick={onClick} />
      <ProfileName user={props.user} />
      <ProfileStats user={props.user} />
      {
        userInfo?.user._id !== userId && <ProfileControlBar user={props.user} />
      }
    </FlexColumn>
  )
}

export default ProfileIdentity