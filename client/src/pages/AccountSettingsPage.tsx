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
/**
 * Renders the account settings page for an authenticated user.
 *
 * The page provides controls for changing the user's password, updating
 * account details, and deleting the account. It also redirects unauthenticated
 * users to the home page.
 *
 * Account deletion clears the user's authentication credentials and displays
 * a confirmation alert when successful. Errors returned by the API are
 * displayed through the application's alert system.
 *
 * @returns {JSX.Element} The account settings page containing account
 * management controls.
 */
const AccountSettingsPage = () => {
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
      navigate('/')
    }
  }, [navigate, userInfo])
  const { setAlertActive } = useAppContext()
  const [ deleteUser, { isLoading } ] = useDeleteUserMutation()
/**
 * Controls whether the account details update form is displayed.
 */
  const [ updateUserFormActive, setUpdateUserFormActive ] = useState(false)
  const dispatch = useDispatch()
/**
 * Deletes the currently authenticated user's account.
 *
 * On successful deletion, the user's authentication credentials are removed
 * from the Redux store and a success alert is displayed. If the API request
 * fails, the error message returned by the API is displayed instead.
 *
 * @async
 * @returns {Promise<void>} A promise that resolves after the deletion
 * request has completed.
 */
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