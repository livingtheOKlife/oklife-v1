import { Link } from 'react-router-dom'
import { FlexBetweenCenter } from '../utils/FlexBetweenCenter'
import OKlife from '../shared/OKlife'
import ControlPanel from './header/ControlPanel'

const HeaderContainer = () => {
  return (
    <FlexBetweenCenter component='header' id='header-container' sx={{
        padding: '0.25rem 0.75rem',
      }}>
        <Link to='/' style={{ padding: '0.5rem 0.25rem' }}>
          <OKlife fontSize={1.3} />
        </Link>
        <ControlPanel />
      </FlexBetweenCenter>
  )
}

export default HeaderContainer