import { Link } from 'react-router-dom'
import { FlexBetweenCenter } from '../utils/FlexBetweenCenter'
import OKlife from '../shared/OKlife'
import ControlPanel from './header/ControlPanel'

const HeaderContainer = () => {
  return (
    <FlexBetweenCenter component='header' id="header-container" sx={{
        padding: '4px 12px',
      }}>
        <Link to='/' style={{ padding: '8px 4px' }}>
          <OKlife fontSize={1.3} />
        </Link>
        <ControlPanel />
      </FlexBetweenCenter>
  )
}

export default HeaderContainer