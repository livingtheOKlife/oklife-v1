import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import type { AuthStateType } from '../store'
import MainContainer from '../components/layout/MainContainer'
import VerifyEmailForm from '../components/shared/forms/VerifyEmailForm'
/**
 * Renders the email verification page.
 *
 * Redirects unauthenticated users to the sign-in page. Authenticated users
 * are presented with the VerifyEmailForm component, which allows them to
 * verify their email address using the verification code sent to them.
 *
 * @returns {JSX.Element} The email verification page containing the
 * VerifyEmailForm component.
 */
const VerifyEmailPage = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const navigate = useNavigate()
/**
 * Redirects unauthenticated users to the home page.
 *
 * The effect runs whenever the authentication state or navigation function
 * changes and prevents unauthenticated users from accessing account
 * settings.
 */
  useEffect(() => {
    if (!userInfo) {
      navigate('/sign-in')
    }
  }, [navigate, userInfo])
  return (
    <MainContainer>
      <VerifyEmailForm />
    </MainContainer>
  )
}

export default VerifyEmailPage