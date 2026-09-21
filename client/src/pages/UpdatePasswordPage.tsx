import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import type { AuthStateType } from '../store'
import MainContainer from '../components/layout/MainContainer'
import UpdatePasswordForm from '../components/shared/forms/UpdatePasswordForm'
/**
 * Renders the authenticated user's password update page.
 *
 * Redirects unauthenticated users to the home page. Authenticated users
 * are presented with the UpdatePasswordForm component, which allows them
 * to change their current password.
 *
 * @returns {JSX.Element} The password update page containing the
 * UpdatePasswordForm component.
 */
const UpdatePasswordPage = () => {
  const { userInfo } = useSelector((state: AuthStateType) => state.auth)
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
      navigate('/')
    }
  }, [navigate, userInfo])
  return (
    <MainContainer>
      <UpdatePasswordForm />
    </MainContainer>
  )
}

export default UpdatePasswordPage