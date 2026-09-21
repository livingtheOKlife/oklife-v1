import { Box, useTheme } from '@mui/material'
import { FormControl } from './FormControl'

const FormDivider = () => {
  const { palette } = useTheme()
  return (
    <FormControl component='div' sx={{
      flexDirection: 'row',
      alignItems: 'center',
      gap: '0.75rem'
    }}>
      <Box component='div' style={{
        height: '1px',
        width: '100%',
        margin: '2px 0 0 1rem',
        backgroundColor: palette.grey[500]
      }}></Box>
      <span>or</span>
      <Box component='div' style={{
        height: '1px',
        width: '100%',
        margin: '2px 1rem 0 0',
        backgroundColor: palette.grey[500]
      }}></Box>
    </FormControl>
  )
}

export default FormDivider