import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import type { AuthStateType } from '../store'
import MainContainer from '../components/layout/MainContainer'
import UpdatePasswordForm from '../components/shared/forms/UpdatePasswordForm'

const UpdatePasswordPage = () => {
  const { userInfo } = useSelector((state: AuthStateType) => state.auth)
  const navigate = useNavigate()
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