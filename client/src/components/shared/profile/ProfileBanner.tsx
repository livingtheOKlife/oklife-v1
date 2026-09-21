import { Box, useMediaQuery, useTheme } from '@mui/material'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { MdLandscape } from 'react-icons/md'
import { useAppContext } from '../../../hooks/useAppContext'
import type { AuthStateType } from '../../../store'
import { FlexCenter } from '../../utils/FlexCenter'

type User = {
  _id: string
  bannerPicture: string
}

type Props = {
  user: User
}

const ProfileBanner = (props: Props) => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const { setModalActive } = useAppContext()
  const { palette } = useTheme()
  const darkMode = useMediaQuery('(prefers-color-scheme: dark)')
  const navigate = useNavigate()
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
          backgroundRepeat: 'none'
        }}></Box>
      }
    </FlexCenter>
  )
}

export default ProfileBanner