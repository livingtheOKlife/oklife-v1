import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import type { AuthStateType } from '../store'
import MainContainer from '../components/layout/MainContainer'
import ForgotPasswordForm from '../components/shared/forms/ForgotPasswordForm'
/**
 * Renders the forgot password page.
 *
 * Authenticated users are redirected to the home page, while unauthenticated
 * users are presented with the form for requesting a password reset email.
 *
 * @returns {JSX.Element} The forgot password page containing the
 * {@link ForgotPasswordForm}.
 */
const ForgotPasswordPage = () => {
  const { userInfo } = useSelector((state: AuthStateType) => state.auth)
  const navigate = useNavigate()
/**
 * Redirects authenticated users to the home page.
 *
 * This prevents users who are already signed in from accessing the
 * password recovery page.
 */
  useEffect(() => {
    if (userInfo) {
      navigate('/')
    }
  }, [navigate, userInfo])
  return (
    <MainContainer>
      <ForgotPasswordForm />
    </MainContainer>
  )
}

export default ForgotPasswordPage