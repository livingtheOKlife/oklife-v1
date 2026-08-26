import { Box } from '@mui/material'

type Props = {
  children: React.ReactNode
}

const MainContainer = (props: Props) => {
  return (
    <Box component='main' id="main-container" style={{
      justifyContent: 'space-between',
      height: '100%',
      width: '100%',
      overflowY: 'scroll'
    }}>
      {props.children}
    </Box>
  )
}

export default MainContainer