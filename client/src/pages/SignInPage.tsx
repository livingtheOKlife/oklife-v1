import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import type { AuthStateType } from '../store'
import MainContainer from '../components/layout/MainContainer'
import SignInForm from '../components/shared/forms/SignInForm'
/**
 * Renders the sign-in page.
 *
 * Unauthenticated users are presented with the sign-in form. Users who are
 * already authenticated are redirected to the home page to prevent them from
 * accessing the sign-in flow unnecessarily.
 *
 * @returns {JSX.Element} The sign-in page containing the {@link SignInForm}.
 */
const SignInPage = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const navigate = useNavigate()
/**
 * Redirects authenticated users to the home page.
 *
 * This effect runs whenever the authentication state changes and prevents
 * authenticated users from accessing the sign-in page.
 */
  useEffect(() => {
    if (userInfo) {
      navigate('/')
    }
  }, [navigate, userInfo])
  return (
    <MainContainer>
      <SignInForm />
    </MainContainer>
  )
}

export default SignInPage