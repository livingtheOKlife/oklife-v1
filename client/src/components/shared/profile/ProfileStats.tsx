import { useMediaQuery, useTheme } from '@mui/material'
import { MdPeople, MdPerson } from 'react-icons/md'
import { FlexCenter } from '../../utils/FlexCenter'

type User = {
  followers: string[]
  following: string[]
}

type Props = {
  user: User
}

const ProfileStats = (props: Props) => {
  const { palette } = useTheme()
  const darkMode = useMediaQuery('(prefers-color-scheme: dark)')
  return (
    <FlexCenter component='div' sx={{
      alignSelf: 'center',
      gap: '1rem',
      width: '100%',
      maxWidth: '240px',
      padding: '1rem',
      borderWidth: '0.25rem 0 0.25rem 0',
      borderStyle: 'solid',
      borderColor: darkMode ? palette.secondary.dark : palette.grey[700],
      margin: '1rem 0'
    }}>
      <FlexCenter component='div' sx={{
        gap: '0.25rem'
      }}>
        <MdPeople fontSize='24px' />
        <span style={{
          fontSize: '16px'
        }}>{props.user.followers.length}</span>
      </FlexCenter>
      <FlexCenter component='div' sx={{
        gap: '0.25rem'
      }}>
        <MdPerson fontSize='24px' />
        <span style={{
          fontSize: '16px'
        }}>{props.user.following.length}</span>
      </FlexCenter>
    </FlexCenter>
  )
}

export default ProfileStats