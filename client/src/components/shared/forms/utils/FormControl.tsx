import { styled } from '@mui/system'
import { Box } from '@mui/material'

type Type = {
  component: string
}

export const FormControl = styled(Box)<Type> ({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
  width: '100%'
})