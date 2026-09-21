import { FlexColumn } from '../utils/FlexColumn'

type Props = {
  children: React.ReactNode
}

const MainContainer = (props: Props) => {
  return (
    <FlexColumn component='main' id='main-container' sx={{
      height: '100%',
      width: '100%',
      overflowY: 'scroll'
    }}>
      {props.children}
    </FlexColumn>
  )
}

export default MainContainer