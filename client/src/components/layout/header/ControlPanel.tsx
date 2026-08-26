import { MdMenu, MdSearch } from 'react-icons/md'
import { useAppContext } from '../../../hooks/useAppContext'
import { FlexBetweenCenter } from '../../utils/FlexBetweenCenter'

const ControlPanel = () => {
  const {
    setSearchActive,
    setMenuActive
  } = useAppContext()
  return (
    <FlexBetweenCenter component='ul' sx={{ gap: '6px' }}>
      <li onClick={() => setSearchActive()} style={{
        display: 'flex',
        padding: '4px',
        cursor: 'pointer'
      }}>
        <MdSearch fontSize='1.4rem' />
      </li>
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