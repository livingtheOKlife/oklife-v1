import { useTheme, type SxProps, type Theme } from '@mui/material'
import { MdVerified } from 'react-icons/md'
import { FlexCenter } from '../../utils/FlexCenter'

type User = {
  _id: string
  firstName: string
  surname: string
  username: string
  isEmailVerified: boolean
}

type Props = {
  user: User
  sx?: SxProps<Theme>
}

const ProfileName = (props: Props) => {
  const { palette } = useTheme()
  return(
    <FlexCenter component='div' sx={{
      flexDirection: 'column',
      margin: '0.5rem 0 0 0',
      ...props.sx
    }}>
      <FlexCenter component='div' sx={{
        gap: '0.35rem',
        fontSize: '16px'
      }}>
        {
          props.user.surname !== ''
            ? <span>{props.user.firstName} {props.user.surname}</span>
            : props.user.firstName !== '' &&
              <span>{props.user.firstName}</span>
        }
        {
          props.user.isEmailVerified ? <MdVerified color={palette.success.main} />
          : <MdVerified color={palette.grey[300]} />
        }
      </FlexCenter>
      <span style={{
        marginTop: '-0.2rem',
        fontSize: '10px'
      }}>@{props.user.username}</span>
    </FlexCenter>
  )
}

export default ProfileName