import { styled } from '@mui/system'
import { Box } from '@mui/material'

type Type = {
  component: string
}

export const FlexCenter = styled(Box)<Type> ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
})