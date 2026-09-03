import { Box, useTheme } from '@mui/material'
import { MdOutlineDoorFront } from 'react-icons/md'

type Props = {
  onClick: () => void
}

const SignOutButton = (props: Props) => {
  const { palette } = useTheme()
  return (
    <Box component='button' type='button' style={{
      alignSelf: 'center',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '0.25rem',
      width: '100%',
      maxWidth: '444px',
      padding: '0.66rem 1rem',
      borderRadius: '0.25rem',
      margin: '1rem 0',
      backgroundColor: palette.primary.main,
      color: palette.text.secondary
    }} onClick={props.onClick}>
      <MdOutlineDoorFront fontSize='1rem' />
      <span>Logout</span>
    </Box>
  )
}

export default SignOutButton