import { Box } from '@mui/material'

type Props = {
  children: React.ReactNode
}

const MainContainer = (props: Props) => {
  return (
    <Box component='main' id='main-container' style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      width: '100%',
      padding: '0 1rem 1rem 1rem',
      overflowY: 'scroll'
    }}>
      {props.children}
    </Box>
  )
}

export default MainContainer