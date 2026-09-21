import { useEffect, useState } from 'react'
import { Box } from '@mui/material'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { MdDelete, MdDraw, MdUpdate } from 'react-icons/md'
import type { AuthStateType } from '../store'
import { useAppContext } from '../hooks/useAppContext'
import { useDeleteUserMutation } from '../api/userApiSlice'
import { clearCredentials } from '../api/authSlice'
import MainContainer from '../components/layout/MainContainer'
import UpdateUserForm from '../components/shared/forms/UpdateUserForm'
import Button from '../components/shared/buttons/Button'

const AccountSettingsPage = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const navigate = useNavigate()
  useEffect(() => {
    if (!userInfo) {
      navigate('/')
    }
  }, [navigate, userInfo])
  const { setAlertActive } = useAppContext()
  const [ deleteUser, { isLoading } ] = useDeleteUserMutation()
  const [ updateUserFormActive, setUpdateUserFormActive ] = useState(false)
  const dispatch = useDispatch()
  const onDeleteUser = async () => {
    try {
      await deleteUser(userInfo.user._id).unwrap()
      dispatch(clearCredentials())
      setAlertActive('Account deleted successfully, come back soon...', 'success')
    } catch (error: unknown) {
      const err = error as {
        data: {
          message: string
        }
      }
      setAlertActive(err.data.message, 'error')
    }
  }
  return (
    <MainContainer>
      <Box component='nav' style={{
        alignSelf: 'center',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        height: '100%',
        width: '100%',
        maxWidth: '444px',
        padding: '1rem'
      }}>
        <Button onClick={() => navigate('/update-password/')}>
          <MdDraw fontSize='16px' />
          <span>Change password</span>
        </Button>
        {
          updateUserFormActive ? <UpdateUserForm updateUserFormActive={updateUserFormActive} setUpdateUserFormActive={setUpdateUserFormActive} />
          : <Button onClick={() => setUpdateUserFormActive(!updateUserFormActive)}>
            <MdUpdate fontSize='16px' />
            <span>Update account details</span>
          </Button>
        }
        <Button type='alert' isLoading={isLoading} onClick={onDeleteUser}>
          <MdDelete fontSize='16px' />
          <span>Delete account</span>
        </Button>
      </Box>
    </MainContainer>
  )
}

export default AccountSettingsPage