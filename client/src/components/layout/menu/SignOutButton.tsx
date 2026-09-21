import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { MdOutlineDoorFront } from 'react-icons/md'
import { useSignOutMutation } from '../../../api/authApiSlice'
import { clearCredentials } from '../../../api/authSlice'
import { useAppContext } from '../../../hooks/useAppContext'
import Button from '../../shared/buttons/Button'

const SignOutButton = () => {
  const { setMenuInactive, setAlertActive } = useAppContext()
  const [ signOut, { isLoading } ] = useSignOutMutation()
  const dispatch = useDispatch()
  const navigate = useNavigate()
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