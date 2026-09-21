import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { MdOutlineDoorFront } from 'react-icons/md'
import { useSignOutMutation } from '../../../api/authApiSlice'
import { clearCredentials } from '../../../api/authSlice'
import { useAppContext } from '../../../hooks/useAppContext'
import Button from '../../shared/buttons/Button'
/**
 * Renders a button that signs the current user out of the application.
 *
 * The component sends a sign-out request through the authentication API.
 * When the request succeeds, the user's authentication credentials are
 * cleared from the Redux store, the navigation menu is closed, a success
 * alert is displayed, and the user is redirected to the application's
 * home page.
 *
 * While the sign-out request is in progress, the button displays its
 * loading state. If the request fails, an error alert containing the
 * resulting error is displayed.
 *
 * @returns {JSX.Element} A sign-out button with loading and error handling.
 *
 * @example
 * <SignOutButton />
 */
const SignOutButton = () => {
  const { setMenuInactive, setAlertActive } = useAppContext()
  const [ signOut, { isLoading } ] = useSignOutMutation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
/**
 * Executes the sign-out flow for the current user.
 *
 * On successful sign-out, authentication credentials are removed,
 * the navigation menu is closed, a success notification is displayed,
 * and the user is redirected to the home page.
 *
 * @returns {Promise<void>} A promise that resolves when the sign-out
 * operation and its associated UI updates have completed.
 */
  const signOutHandler = async () => {
    try {
      await signOut().unwrap()
      dispatch(clearCredentials())
      setMenuInactive()
      setAlertActive('Ciao for now!', 'success')
      navigate('/')
    } catch (error) {
      setAlertActive(`Logout failed - ${error}`, 'error')
    }
  }
  return (
    <Button type='alert' isLoading={isLoading} onClick={signOutHandler}>
      <MdOutlineDoorFront fontSize='1rem' />
      <span>Logout</span>
    </Button>
  )
}

export default SignOutButton