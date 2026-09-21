import { useTheme } from '@mui/material'
import { FlexCenter } from '../utils/FlexCenter'
/**
 * Props accepted by the {@link OKlife} component.
 *
 * @property {number} fontSize - Base font size, in rem units, used to
 * determine the size of the logo text.
 */
type Props = {
  fontSize: number
}
/**
 * Renders the OKlife brand logo.
 *
 * The "OK" portion is displayed using the primary theme colour and a
 * handwritten-style font, while the "life" portion uses the default theme
 * text colour. The overall logo size is derived from the supplied
 * `fontSize` prop.
 *
 * @param {Props} props - Component properties.
 * @returns {JSX.Element} The styled OKlife logo.
 */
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