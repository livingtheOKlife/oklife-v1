import { useTheme } from '@mui/material'
import MainContainer from '../components/layout/MainContainer'
import { FlexCenter } from '../components/utils/FlexCenter'
import { Link } from 'react-router-dom'

const PageNotFoundPage = () => {
  const { palette } = useTheme()
  return (
    <MainContainer>
      <FlexCenter component='div' style={{
        flexDirection: 'column',
        gap: '2rem',
        height: '100%',
        width: '100%'
      }}>
        <h2 style={{
          marginRight: '5px',
          fontFamily: '"Rock Salt", sans-serif',
          fontSize: '4rem',
          fontWeight: '800',
          letterSpacing: '-4px',
          lineHeight: 1,
          color: palette.primary.main
        }}>404</h2>
        <span>Page not found</span>
        <Link to='/' style={{
          color: palette.primary.main
        }}>Return home</Link>
      </FlexCenter>
    </MainContainer>
  )
}

export default PageNotFoundPage