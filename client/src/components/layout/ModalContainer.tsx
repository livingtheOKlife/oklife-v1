import { useTheme } from '@mui/material'
import { MdClose } from 'react-icons/md'
import { useAppContext } from '../../hooks/useAppContext'
import { AbsoluteFull } from '../utils/AbsoluteFull'
import { FlexColumn } from '../utils/FlexColumn'
import IconButton from '../shared/buttons/IconButton'
import UploadProfilePicture from './modal/UploadProfilePicture'
import UploadBannerPicture from './modal/UploadBannerPicture'
import ViewBannerPicture from './modal/ViewBannerPicture'
import ViewProfilePicture from './modal/ViewProfilePicture'
import CreateBlog from './modal/CreateBlog'
/**
 * Renders the application's modal overlay and its active modal content.
 *
 * The modal is displayed when an active modal payload exists in the
 * application context. The modal type determines which modal content
 * component is rendered:
 *
 * - `upload-profile-picture` renders {@link UploadProfilePicture}.
 * - `view-profile-picture` renders {@link ViewProfilePicture}.
 * - `upload-banner-picture` renders {@link UploadBannerPicture}.
 * - `view-banner-picture` renders {@link ViewBannerPicture}.
 *
 * The modal can be dismissed using the close button, which clears the
 * active modal from the application context.
 *
 * @returns {JSX.Element | false} The modal overlay when a modal is active,
 * or `false` when no modal is currently active.
 *
 * @example
 * <ModalContainer />
 */
const ModalContainer = () => {
  const { state, setModalInactive } = useAppContext()
  const { palette } = useTheme()
  return state.modal !== null &&
    <AbsoluteFull component='aside' id='modal-container' sx={{
      padding: '1.5rem',
      backgroundColor: 'rgb(0, 0, 0, 0.80)',
      animation: 'fade-in 0.24s forwards ease-out'
    }}>
      <FlexColumn component='div' style={{
        position: 'relative',
        height: '100%',
        width: '100%',
        borderRadius: '1rem',
        backgroundColor: palette.background.default,
        opacity: 0,
        animation: 'fade-in 0.48s forwards ease-in',
        animationDelay: '0.24s'
      }}>
        <IconButton sx={{
          alignSelf: 'flex-end'
        }} onClick={() => setModalInactive()}>
          <MdClose color={palette.text.primary} />
        </IconButton>
        {
          state.modal.type === 'upload-profile-picture' ? <UploadProfilePicture />
          : state.modal.type === 'view-profile-picture' ? <ViewProfilePicture />
          : state.modal.type === 'upload-banner-picture' ? <UploadBannerPicture />
          : state.modal.type === 'view-banner-picture' ? <ViewBannerPicture />
          : state.modal.type === 'create-blog' && <CreateBlog />
        }
      </FlexColumn>
    </AbsoluteFull>
}

export default ModalContainer