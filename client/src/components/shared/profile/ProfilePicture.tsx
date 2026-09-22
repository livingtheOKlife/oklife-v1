import { Box, useMediaQuery, useTheme, type SxProps, type Theme } from '@mui/material'
import { MdPerson } from 'react-icons/md'
import { FlexCenter } from '../../utils/FlexCenter'
/**
 * Represents the user data required by the profile picture component.
 *
 * @property {string} profilePicture - URL of the user's profile picture.
 * An empty string indicates that no profile picture has been set.
 */
type User = {
  profilePicture: string
}
/**
 * Props accepted by the {@link ProfilePicture} component.
 *
 * @property {User} user - User data used to determine which profile picture
 * should be displayed.
 * @property {SxProps<Theme>} [sx] - Optional MUI styles that override or
 * extend the component's default styles.
 * @property {() => void} onClick - Callback invoked when the profile picture
 * is clicked.
 */
type Props = {
  user: User
  sx?: SxProps<Theme>
  onClick: () => void
}
/**
 * Renders a clickable circular profile picture for a user.
 *
 * When a profile picture URL is available, it is displayed as a cover
 * background image. When no profile picture has been provided, a default
 * person icon is displayed instead.
 *
 * The placeholder background and icon colour are adjusted according to the
 * user's preferred system colour scheme. Custom MUI styles can be supplied
 * through the `sx` prop.
 *
 * @param {Props} props - Component properties.
 * @returns {JSX.Element} A clickable profile picture component.
 */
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
          backgroundRepeat: 'no-repeat'
        }}></Box>
      }
    </FlexCenter>
  )
}

export default ProfilePicture