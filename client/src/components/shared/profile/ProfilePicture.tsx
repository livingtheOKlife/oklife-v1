import { Box, useMediaQuery, useTheme, type SxProps, type Theme } from '@mui/material'
import { MdPerson } from 'react-icons/md'
import { FlexCenter } from '../../utils/FlexCenter'

type User = {
  profilePicture: string
}

type Props = {
  user: User
  sx?: SxProps<Theme>
  onClick: () => void
}

const ProfilePicture = (props: Props) => {
  const { palette } = useTheme()
  const darkMode = useMediaQuery('(prefers-color-scheme: dark)')
  return (
    <FlexCenter component='div' sx={{
      aspectRatio: '1/1',
      borderRadius: '50%',
      backgroundColor: darkMode ? palette.secondary.dark : palette.grey[700],
      color: darkMode ? 'rgb(255, 255, 255, 0.08)' : palette.grey[800],
      overflow: 'hidden',
      cursor: 'pointer',
      ...props.sx
    }} onClick={props.onClick}>
      {
        props.user.profilePicture === '' ? <MdPerson fontSize='4rem' />
        : <Box component='div' style={{
          height: '100%',
          width: '100%',
          backgroundImage: `url('${props.user.profilePicture}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'none'
        }}></Box>
      }
    </FlexCenter>
  )
}

export default ProfilePicture