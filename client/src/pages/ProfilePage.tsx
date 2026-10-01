import { useParams } from 'react-router-dom'
import { useGetUserQuery } from '../api/userApiSlice'
import MainContainer from '../components/layout/MainContainer'
import ProfileIdentity from '../components/shared/profile/ProfileIdentity'
import Spinner from '../components/shared/Spinner'
import { useGetBlogsByUserQuery } from '../api/blogApiSlice'
import BlogFeed from '../components/shared/BlogFeed'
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
    data: blogFeedData,
    isLoading: blogFeedLoading,
    isError: blogFeedError
  } = useGetBlogsByUserQuery(userId)
  const {
    data: profileIdentityData,
    isLoading: profileIdentityLoading,
    isError: profileIdentityError,
  } = useGetUserQuery(userId)
  if (profileIdentityLoading || blogFeedLoading) {
    return (
      <MainContainer>
        <Spinner />
      </MainContainer>
    )
  }
  if (profileIdentityError || blogFeedError) {
    return (
      <MainContainer>
        <span>Failed to load profile</span>
      </MainContainer>
    )
  }
  return (
    <MainContainer>
      <ProfileIdentity user={profileIdentityData.user} />
      <BlogFeed blogs={blogFeedData.blogs} />
    </MainContainer>
  )
}

export default ProfilePage