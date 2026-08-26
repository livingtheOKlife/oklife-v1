import { styled } from '@mui/system'
import { Box } from '@mui/material'

type Type = {
  component: string
}

export const FlexBetweenCenter = styled(Box)<Type> ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
})