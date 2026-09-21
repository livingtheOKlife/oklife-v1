import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import type { AuthStateType } from '../store'
import MainContainer from '../components/layout/MainContainer'
import ResetPasswordForm from '../components/shared/forms/ResetPasswordForm'
/**
 * Renders the password reset page.
 *
 * Unauthenticated users can use the page to enter a new password through
 * the password reset form. Authenticated users are redirected to the home
 * page to prevent access to the password reset flow.
 *
 * @returns {JSX.Element} The password reset page containing the
 * {@link ResetPasswordForm}.
 */
const ResetPasswordPage = () => {
  const { userInfo } = useSelector((state: AuthStateType) => state.auth)
  const navigate = useNavigate()
/**
 * Redirects authenticated users to the home page.
 *
 * This effect runs when the authentication state changes and prevents
 * authenticated users from accessing the password reset page.
 */
  useEffect(() => {
    if (userInfo) {
      navigate('/')
    }
  }, [navigate, userInfo])
  return (
    <MainContainer>
      <ResetPasswordForm />
    </MainContainer>
  )
}

export default ResetPasswordPage