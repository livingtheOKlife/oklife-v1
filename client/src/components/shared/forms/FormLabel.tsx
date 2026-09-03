import { Box } from '@mui/material'

type Props = {
  children: React.ReactNode
}

const FormLabel = (props: Props) => {
  return (
    <Box component='label' style={{
      padding: '0 1rem'
    }}>
      {props.children}
    </Box>
  )
}

export default FormLabel