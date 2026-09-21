import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import {  useNavigate } from 'react-router-dom'
import type { AuthStateType } from '../store'
import MainContainer from '../components/layout/MainContainer'
import CreateAccountForm from '../components/shared/forms/CreateAccountForm'

const CreateAccountPage = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const navigate = useNavigate()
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