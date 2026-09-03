import { useTheme } from '@mui/material'

type Props = {
  children: React.ReactNode
}

const FormButton = (props: Props) => {
  const { palette } = useTheme()
  return (
    <button type='submit' style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '0.25rem',
      padding: '0.66rem 1rem',
      borderRadius: '0.25rem',
      margin: '1rem 0',
      backgroundColor: palette.primary.main,
      color: palette.text.secondary
    }}>
      {props.children}
    </button>
  )
}

export default FormButton