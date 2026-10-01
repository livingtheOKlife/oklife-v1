import { FlexColumn } from '../utils/FlexColumn'
/**
 * Props accepted by the {@link MainContainer} component.
 *
 * @property {React.ReactNode} children - Content rendered inside the main
 * application container.
 */
type Props = {
  children: React.ReactNode
}
/**
 * Provides the primary scrollable container for the application's main
 * content.
 *
 * The container renders as a semantic `<main>` element and fills the
 * available height and width of its parent. Vertical overflow is enabled
 * to allow the main application content to scroll independently.
 *
 * @param {Props} props - Component props.
 * @param {React.ReactNode} props.children - Content to render inside the
 * main container.
 *
 * @returns {JSX.Element} A full-size, vertically scrollable main content
 * container.
 *
 * @example
 * <MainContainer>
 *   <HomePage />
 * </MainContainer>
 */
const MainContainer = (props: Props) => {
  return (
    <FlexColumn component='main' id='main-container' sx={{
      height: '100%',
      width: '100%',
      padding: '0 0 1.5rem 0',
      overflowY: 'scroll'
    }}>
      {props.children}
    </FlexColumn>
  )
}

export default MainContainer