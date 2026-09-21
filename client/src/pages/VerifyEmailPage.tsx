import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import type { AuthStateType } from '../store'
import MainContainer from '../components/layout/MainContainer'
import VerifyEmailForm from '../components/shared/forms/VerifyEmailForm'

const VerifyEmailPage = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const navigate = useNavigate()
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