import { useParams } from 'react-router-dom'
import { useGetUserQuery } from '../api/userApiSlice'
import MainContainer from '../components/layout/MainContainer'
import ProfileIdentity from '../components/shared/profile/ProfileIdentity'
import Spinner from '../components/shared/Spinner'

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