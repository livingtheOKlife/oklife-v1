import { useParams } from 'react-router-dom'
import { useGetUserQuery } from '../../../api/userApiSlice'
import { FlexCenter } from '../../utils/FlexCenter'
import { FlexColumn } from '../../utils/FlexColumn'
import Spinner from '../../shared/Spinner'
/**
 * Displays the profile picture belonging to the user identified by the
 * current route parameter.
 *
 * The component retrieves the user's profile data through the
 * {@link useGetUserQuery} RTK Query hook and renders the profile picture
 * once the request has completed successfully.
 *
 * While the user data is being fetched, a loading spinner is displayed.
 * If the request fails, an error message is displayed instead of the
 * profile picture.
 *
 * @returns {JSX.Element} A loading state, error state, or the user's
 * profile picture.
 *
 * @example
 * <ViewProfilePicture />
 */
const ViewProfilePicture = () => {
  const { userId } = useParams()
  const {
    data,
    isLoading,
    isError,
  } = useGetUserQuery(userId)
  if (isLoading) {
    return (
      <FlexCenter component='div' sx={{
        height: '100%',
        padding: '0 1rem 1.5rem 1rem'
      }}>
        <Spinner />
      </FlexCenter>
    )
  }
  if (isError) {
    return (
      <FlexCenter component='div' sx={{
        height: '100%',
        padding: '1rem 1rem 1.5rem 1rem'
      }}>
        <span>Failed to load profile</span>
      </FlexCenter>
    )
  }
  return (
    <FlexColumn component='div' sx={{
      height: '100%',
      padding: '0 1rem 1.5rem 1rem',
      overflowY: 'scroll'
    }}>
      <img src={data.user.profilePicture} style={{
        width: '100%'
      }} />
    </FlexColumn>
  )
}

export default ViewProfilePicture