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

const MenuIdentity = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const { setMenuInactive } = useAppContext()
  const { data } = useGetUserQuery(userInfo.user._id)
  const user = data?.user ?? userInfo?.user
  const navigate = useNavigate()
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