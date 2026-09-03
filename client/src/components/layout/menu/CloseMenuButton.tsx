import { Box, useTheme } from '@mui/material'
import { MdClose } from 'react-icons/md'

type Props = {
  onClick: () => void
}

const CloseMenuButton = (props: Props) => {
  const { palette } = useTheme()
  return (
    <Box component='button' type='button' onClick={props.onClick} style={{
      alignSelf: 'flex-end',
      display: 'flex',
      padding: '4px',
      marginRight: '-0.25rem',
      color: palette.text.primary,
      cursor: 'pointer'
    }}>
      <MdClose fontSize='1.4rem' />
    </Box>
  )
}

export default CloseMenuButton