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

type Props = {
  user: User
}

const ProfileIdentity = (props: Props) => {
  const { userInfo } = useSelector((state: AuthStateType) => state.auth)
  const { userId } = useParams()
  const { setModalActive } = useAppContext()
  const navigate = useNavigate()
  const { palette } = useTheme()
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