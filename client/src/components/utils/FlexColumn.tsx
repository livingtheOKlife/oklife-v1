import { styled } from '@mui/system'
import { Box } from '@mui/material'

type Type = {
  component: string
}

export const FlexColumn = styled(Box)<Type> ({
  display: 'flex',
  flexDirection: 'column'
})