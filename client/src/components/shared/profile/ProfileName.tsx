import { useTheme, type SxProps, type Theme } from '@mui/material'
import { MdVerified } from 'react-icons/md'
import { FlexCenter } from '../../utils/FlexCenter'
/**
 * Represents the user data required to render the profile name.
 *
 * @property {string} _id - Unique identifier of the user.
 * @property {string} firstName - User's first name.
 * @property {string} surname - User's surname.
 * @property {string} username - User's unique username.
 * @property {boolean} isEmailVerified - Indicates whether the user's email
 * address has been verified.
 */
type User = {
  _id: string
  firstName: string
  surname: string
  username: string
  isEmailVerified: boolean
}
/**
 * Props accepted by the {@link ProfileName} component.
 *
 * @property {User} user - User data used to display the user's name,
 * username, and email verification status.
 * @property {SxProps<Theme>} [sx] - Optional MUI styles that override or
 * extend the component's default styles.
 */
type Props = {
  user: User
  sx?: SxProps<Theme>
}
/**
 * Renders a user's display name, username, and email verification status.
 *
 * The user's first name and surname are displayed when available. The
 * surname is omitted when it is empty. A verification icon is displayed
 * alongside the user's name, with its colour indicating whether the user's
 * email address has been verified.
 *
 * The user's username is displayed below their name with an `@` prefix.
 * Additional MUI styles can be supplied through the `sx` prop.
 *
 * @param {Props} props - Component properties.
 * @returns {JSX.Element} A component displaying the user's profile name,
 * username, and verification status.
 */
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