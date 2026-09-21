import { useParams } from 'react-router-dom'
import { useGetUserQuery } from '../../../api/userApiSlice'
import { FlexCenter } from '../../utils/FlexCenter'
import { FlexColumn } from '../../utils/FlexColumn'
import Spinner from '../../shared/Spinner'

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