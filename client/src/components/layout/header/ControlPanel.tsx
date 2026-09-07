import { MdMenu, MdPerson, MdSearch } from 'react-icons/md'
import { useAppContext } from '../../../hooks/useAppContext'
import { FlexBetweenCenter } from '../../utils/FlexBetweenCenter'
import { useNavigate } from 'react-router-dom'
import type { AuthStateType } from '../../../store'
import { useSelector } from 'react-redux'

const ControlPanel = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const {
    setSearchActive,
    setMenuActive
  } = useAppContext()
  const navigate = useNavigate()
  return (
    <FlexBetweenCenter component='ul' sx={{ gap: '6px' }}>
      <li onClick={() => setSearchActive()} style={{
        display: 'flex',
        padding: '4px',
        cursor: 'pointer'
      }}>
        <MdSearch fontSize='1.4rem' />
      </li>
      {
        !userInfo ? <li onClick={() => navigate('/sign-in')} style={{
            display: 'flex',
            padding: '4px',
            cursor: 'pointer'
          }}>
            <MdPerson fontSize='1.4rem' />
          </li>
        : <li onClick={() => navigate('/profile')} style={{
            display: 'flex',
            padding: '4px',
            cursor: 'pointer'
          }}>
            <MdPerson fontSize='1.4rem' />
          </li>
      }
      <li onClick={() => setMenuActive()} style={{
        display: 'flex',
        padding: '4px',
        cursor: 'pointer'
      }}>
        <MdMenu fontSize='1.4rem' />
      </li>
    </FlexBetweenCenter>
  )
}

export default ControlPanel