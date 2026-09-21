import { useParams } from 'react-router-dom'
import { useGetUserQuery } from '../api/userApiSlice'
import MainContainer from '../components/layout/MainContainer'
import ProfileIdentity from '../components/shared/profile/ProfileIdentity'
import Spinner from '../components/shared/Spinner'
/**
 * Renders a user's profile page.
 *
 * Retrieves the user identified by the `userId` route parameter and displays
 * their profile information. A loading spinner is displayed while the user
 * data is being fetched, and an error message is displayed if the request
 * fails.
 *
 * @returns {JSX.Element} The profile page containing the user's profile
 * information, a loading state, or an error state.
 */
const ProfilePage = () => {
  const { userId } = useParams()
  const {
    data,
    isLoading,
    isError,
  } = useGetUserQuery(userId)
  if (isLoading) {
    return (
      <MainContainer>
        <Spinner />
      </MainContainer>
    )
  }
  if (isError) {
    return (
      <MainContainer>
        <span>Failed to load profile</span>
      </MainContainer>
    )
  }
  return (
    <MainContainer>
      <ProfileIdentity user={data.user} />
    </MainContainer>
  )
}

export default ProfilePage