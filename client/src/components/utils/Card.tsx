import { styled } from '@mui/system'
import { Box } from '@mui/material'

type Type = {
  component: string
}

export const Card = styled(Box)<Type>(({theme}) => ({
  background: theme.palette.card.light,
  boxShadow: 'rgba(0, 0, 0, 0.16) 0px 8px 24px'
}))