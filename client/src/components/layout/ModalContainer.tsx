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
          : state.modal.type === 'view-banner-picture' && <ViewBannerPicture />
        }
      </FlexColumn>
    </AbsoluteFull>
}

export default ModalContainer