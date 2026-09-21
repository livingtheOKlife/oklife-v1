import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import type { AuthStateType } from '../store'
import MainContainer from '../components/layout/MainContainer'
import ForgotPasswordForm from '../components/shared/forms/ForgotPasswordForm'

const ForgotPasswordPage = () => {
  const { userInfo } = useSelector((state: AuthStateType) => state.auth)
  const navigate = useNavigate()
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