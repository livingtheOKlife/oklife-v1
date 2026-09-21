import { Box } from '@mui/material'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { MdSettings } from 'react-icons/md'
import type { AuthStateType } from '../../../store'
import { useAppContext } from '../../../hooks/useAppContext'
import Button from '../../shared/buttons/Button'

const MainNav = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const { setMenuInactive } = useAppContext()
  const navigate = useNavigate()
  const onClick = () => {
    navigate(`/account-settings/${userInfo.user._id}`)
    setMenuInactive()
  }
  return (
    <Box component='nav' style={{
      alignSelf: 'center',
      height: '100%',
      width: '100%',
      maxWidth: '444px'
    }}>
      <Box component='ul'>
        {
          userInfo &&
            <Box component='li'>
              <Button onClick={onClick}>
                <MdSettings fontSize='1rem' />
                <span>Account Settings</span>
              </Button>
            </Box>
        }
      </Box>
    </Box>
  )
}

export default MainNav