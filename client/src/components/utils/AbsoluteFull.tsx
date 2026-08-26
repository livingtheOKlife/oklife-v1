import { styled } from '@mui/system'
import { Box } from '@mui/material'

type Type = {
  component: string
}

export const AbsoluteFull = styled(Box)<Type> ({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
})