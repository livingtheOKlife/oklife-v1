import { Box } from '@mui/material'
import { skipToken } from '@reduxjs/toolkit/query'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSearchUserQuery } from '../api/userApiSlice'
import { FlexCenter } from '../components/utils/FlexCenter'
import MainContainer from '../components/layout/MainContainer'
import ProfilePicture from '../components/shared/profile/ProfilePicture'
import ProfileName from '../components/shared/profile/ProfileName'
import Spinner from '../components/shared/Spinner'
/**
 * Represents the user information required to display a search result.
 *
 * @property {string} _id - The unique identifier of the user.
 * @property {string} username - The user's unique username.
 * @property {string} firstName - The user's first name.
 * @property {string} surname - The user's surname.
 * @property {boolean} isEmailVerified - Whether the user's email address
 * has been verified.
 * @property {string} profilePicture - The URL of the user's profile picture,
 * or an empty string when no picture has been set.
 */
type User = {
  _id: string
  username: string
  firstName: string
  surname: string
  isEmailVerified: boolean
  profilePicture: string
}
/**
 * Renders the search results page.
 *
 * Retrieves the search query from the current route location state and uses
 * it to search for matching users. Matching users are displayed as a list
 * containing their profile picture and profile name.
 *
 * Users can select a search result to navigate to that user's profile page.
 * A loading spinner is displayed while the search request is in progress,
 * and an error message is displayed if the request fails.
 *
 * When no search query is available, the user search query is skipped using
 * RTK Query's `skipToken`.
 *
 * @returns {JSX.Element} The search results page containing the search query
 * and matching users, or the appropriate loading or error state.
 */
const SearchResultsPage = () => {
  const location = useLocation()
/**
 * The search query passed through the router location state.
 *
 * Defaults to an empty string when no query was provided.
 */
  const query = location.state?.query ?? ''
  const {
    data,
    isLoading,
    isError
  } = useSearchUserQuery(query ? query : skipToken)
/**
 * The users returned by the search request.
 *
 * Defaults to an empty array when the request has not returned any data.
 */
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
