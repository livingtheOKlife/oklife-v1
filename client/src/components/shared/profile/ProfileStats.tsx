import { useMediaQuery, useTheme } from '@mui/material'
import { MdPeople, MdPerson } from 'react-icons/md'
import { FlexCenter } from '../../utils/FlexCenter'
/**
 * Represents the user data required to display profile statistics.
 *
 * @property {string[]} followers - IDs of users who follow this user.
 * @property {string[]} following - IDs of users this user follows.
 */
type User = {
  followers: string[]
  following: string[]
}
/**
 * Props accepted by the {@link ProfileStats} component.
 *
 * @property {User} user - User data used to calculate and display the
 * follower and following counts.
 */
type Props = {
  user: User
}
/**
 * Renders the follower and following statistics for a user's profile.
 *
 * The component displays the total number of followers and users that the
 * profile user is following. The statistics are presented with corresponding
 * Material Design icons and adapt their border colour to the user's preferred
 * system colour scheme.
 *
 * @param {Props} props - Component properties.
 * @returns {JSX.Element} A profile statistics component displaying follower
 * and following counts.
 */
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