import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import {  useNavigate } from 'react-router-dom'
import type { AuthStateType } from '../store'
import MainContainer from '../components/layout/MainContainer'
import CreateAccountForm from '../components/shared/forms/CreateAccountForm'
/**
 * Renders the account creation page.
 *
 * Authenticated users whose email address has already been verified are
 * redirected to the home page. Users who are not authenticated or whose
 * email address has not yet been verified can access the account creation
 * form.
 *
 * @returns {JSX.Element} The account creation page containing the
 * {@link CreateAccountForm}.
 */
const CreateAccountPage = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const navigate = useNavigate()
/**
 * Redirects users with a verified email address to the home page.
 *
 * This prevents users who have already completed email verification from
 * accessing the account creation page.
 */
  useEffect(() => {
    if (userInfo?.isEmailVerified) {
      navigate('/')
    }
  }, [navigate, userInfo])
  return (
    <MainContainer>
      <CreateAccountForm />
    </MainContainer>
  )
}

export default CreateAccountPage