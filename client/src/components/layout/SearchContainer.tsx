import { Box } from '@mui/material'

import { useAppContext } from '../../hooks/useAppContext'

const SearchContainer = () => {
  const {
    state,
  } = useAppContext()
  return state.search && 
    <Box component='main' id='main-container' style={{
      position: 'absolute',
      top:'1rem',
      alignSelf:'center',
      maxWidth:'80%',
      animation: 'search-pop 0.32s forwards ease-out'
    }}>SearchContainer</Box>
}

export default SearchContainer