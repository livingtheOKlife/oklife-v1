import { useTheme } from '@mui/material'
import { FlexCenter } from '../utils/FlexCenter'

type Props = {
  fontSize: number
}

const OKlife = (props: Props) => {
  const { palette } = useTheme()
  return (
    <FlexCenter component='span' sx={{
      fontSize: `${props.fontSize / 100 * 90}rem`,
      fontWeight: '600',
      letterSpacing: '0',
      lineHeight: 1,
      color: palette.text.primary,
    }}><em style={{
      marginRight: '5px',
      fontFamily: '"Rock Salt", sans-serif',
      fontSize: `${props.fontSize}rem`,
      fontWeight: '800',
      letterSpacing: '-4px',
      lineHeight: 1,
      color: palette.primary.main
    }}>OK</em>life</FlexCenter>
  )
}

export default OKlife