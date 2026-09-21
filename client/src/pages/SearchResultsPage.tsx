import { Box } from '@mui/material'
import { skipToken } from '@reduxjs/toolkit/query'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSearchUserQuery } from '../api/userApiSlice'
import { FlexCenter } from '../components/utils/FlexCenter'
import MainContainer from '../components/layout/MainContainer'
import ProfilePicture from '../components/shared/profile/ProfilePicture'
import ProfileName from '../components/shared/profile/ProfileName'
import Spinner from '../components/shared/Spinner'

type User = {
  _id: string
  username: string
  firstName: string
  surname: string
  isEmailVerified: boolean
  profilePicture: string
}

const SearchResultsPage = () => {
  const location = useLocation()
  const query = location.state?.query ?? ''
  const {
    data,
    isLoading,
    isError
  } = useSearchUserQuery(query ? query : skipToken)
  const users: User[] = data?.users ?? []
  const navigate = useNavigate()
  if (isLoading) {
    return <MainContainer>
        <FlexCenter component='div'>
          <Spinner />
        </FlexCenter>
      </MainContainer>
  }
  if (isError) {
    return <MainContainer>
        <FlexCenter component='div'>Search failed.</FlexCenter>
      </MainContainer>
  }
  return (
    <MainContainer>
      <FlexCenter component='div' sx={{
        flexDirection: 'column'
      }}>
        <h2>Search results for...</h2>
        <span>"{query}"</span>
      </FlexCenter>
      {
        isLoading ? <Spinner />
        : <Box component='ul' style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            margin: '1rem 0'
          }}>
            {
              users.map((user: User) => (
                <Box component="li" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem',
                  cursor: 'pointer'
                }} key={user._id} onClick={() => navigate(`/profile/${user._id}`)}>
                  <ProfilePicture user={user} sx={{
                    height: '50px'
                  }} onClick={() => navigate(`/profile/${user._id}`)} />
                  <ProfileName user={user} sx={{
                    alignItems: 'flex-start',
                    padding: '0'
                  }} />
                </Box>
              ))
            }
          </Box>
      }
    </MainContainer>
  )
}

export default SearchResultsPage
