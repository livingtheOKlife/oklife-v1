import { useTheme } from '@mui/material'

type Props = {
  children: React.ReactNode
}

const FormError = (props: Props) => {
  const { palette } = useTheme()
  return (
    <span style={{
      padding: '0 1rem',
      fontSize: '0.7rem',
      color: palette.error.main
    }}>
      {props.children}
    </span>
  )
}

export default FormError