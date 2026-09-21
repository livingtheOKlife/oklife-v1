import { useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { MdPhoto } from 'react-icons/md'
import { useUploadBannerPictureMutation } from '../../../api/userApiSlice'
import { useAppContext } from '../../../hooks/useAppContext'
import { FlexColumn } from '../../utils/FlexColumn'
import Button from '../../shared/buttons/Button'
/**
 * Renders a form for uploading a new banner picture for the current user.
 *
 * The component obtains the target user ID from the route parameters and
 * uses the {@link useUploadBannerPictureMutation} RTK Query mutation to
 * upload the selected image as `FormData`.
 *
 * If no image is selected, an error alert is displayed and the upload is
 * not attempted. After a successful upload, a success alert is displayed
 * and the active modal is closed. Upload failures are reported through
 * the application's global alert system.
 *
 * @returns {JSX.Element} A banner picture upload form.
 *
 * @example
 * <UploadBannerPicture />
 */
const UploadBannerPicture = () => {
  const { userId } = useParams()
  const { setAlertActive, setModalInactive } = useAppContext()
  const [ uploadBannerPicture ] = useUploadBannerPictureMutation()
  const { register, handleSubmit } = useForm()
/**
 * Handles submission of the banner picture upload form.
 *
 * Extracts the first selected file, validates that a file was provided,
 * creates a `FormData` payload, and submits it to the banner picture
 * upload endpoint.
 *
 * On success, the user is notified and the modal is closed. If the upload
 * fails, the returned error message is displayed through the global alert
 * system.
 *
 * @param {Record<string, FileList>} data - Form data containing the
 * selected banner picture.
 * @returns {Promise<void>} A promise that resolves after the upload flow
 * has completed.
 */
  const onSubmit = async (data) => {
    try {
      const file = data.bannerPicture?.[0]
      if (!file) {
        setAlertActive('Please select a banner picture', 'error')
        return
      }
      const formData = new FormData()
      formData.append('bannerPicture', file)
      await uploadBannerPicture({ userId, formData }).unwrap()
      setAlertActive('Enjoy your new banner picture', 'success')
      setModalInactive()
    } catch (error: any) {
      setAlertActive(
        error.data.message || 'Failed to upload banner picture',
        'error'
      )
    }
  }
  return (
    <FlexColumn component='form' sx={{
      padding: '0 1rem 1.5rem 1rem'
    }} onSubmit={handleSubmit(onSubmit)}>
      <h2>Upload Banner Picture</h2>
      <span>Select a new picture below</span>
      <input
        type="file"
        accept="image/*"
        {...register('bannerPicture')}
      />
      <Button>
        <MdPhoto fontSize='16px' />
        <span>Upload picture</span>
      </Button>
    </FlexColumn>
  )
}

export default UploadBannerPicture