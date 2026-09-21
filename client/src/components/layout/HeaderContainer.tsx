import { Link } from 'react-router-dom'
import { FlexBetweenCenter } from '../utils/FlexBetweenCenter'
import OKlife from '../shared/OKlife'
import ControlPanel from './header/ControlPanel'
/**
 * Renders the application's primary header.
 *
 * The header contains the OKlife brand, which links to the application's
 * home route, and the {@link ControlPanel} containing the available header
 * controls.
 *
 * The layout is provided by {@link FlexBetweenCenter}, which positions the
 * brand and control panel at opposite sides of the header.
 *
 * @returns {JSX.Element} The application's header navigation container.
 *
 * @example
 * <HeaderContainer />
 */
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