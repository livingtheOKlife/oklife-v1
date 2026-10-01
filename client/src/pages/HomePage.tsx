import { Box, useTheme } from '@mui/material'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import type { AuthStateType } from '../store'
import MainContainer from '../components/layout/MainContainer'
import OKlife from '../components/shared/OKlife'
/**
 * Renders the application's home page.
 *
 * The page displays the application branding along with navigation options
 * for users to sign in or create a new account.
 *
 * @returns {JSX.Element} The home page containing the application branding
 * and authentication navigation links.
 */
const HomePage = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const navigate = useNavigate()
  useEffect(() => {
    if (userInfo) {
      navigate('/feed')
    }
  }, [navigate, userInfo])
  const { palette } = useTheme()
  return (
    <MainContainer>
      <Box component='div' style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '2rem',
        height: '100%',
        width: '100%'
      }}>
        <h2 style={{
          fontSize: '2rem'
        }}>Welcome to the</h2>
        <OKlife fontSize={4} />
        <Box component='div' style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginTop: '2rem'
        }}>
          <span>Already have an account with us?</span>
          <Link to='/sign-in' style={{
            margin: '0.25rem auto',
            color: palette.primary.main
          }}>Sign in</Link>
        </Box>
        <Box component='div' style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          <span>You don't have an account?</span>
          <Link to='/create-account' style={{
            margin: '0.25rem auto',
            color: palette.primary.main
          }}>Sign up</Link>
        </Box>
      </Box>
    </MainContainer>
  )
}

export default HomePage