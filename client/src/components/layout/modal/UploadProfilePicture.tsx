import { useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { MdPhoto } from 'react-icons/md'
import { useUploadProfilePictureMutation } from '../../../api/userApiSlice'
import { useAppContext } from '../../../hooks/useAppContext'
import { FlexColumn } from '../../utils/FlexColumn'
import Button from '../../shared/buttons/Button'
/**
 * Form values managed by the profile picture upload form.
 *
 * @property {FileList} profilePicture - Collection of files selected by the
 * user for the new profile picture. The first file in the collection is
 * uploaded.
 */
type FormValues = {
  profilePicture: FileList
}
/**
 * Renders a form for uploading a new profile picture for the current user.
 *
 * The component obtains the target user ID from the route parameters and
 * uses the {@link useUploadProfilePictureMutation} RTK Query mutation to
 * upload the selected image as `FormData`.
 *
 * If no image is selected, an error alert is displayed and the upload is
 * not attempted. After a successful upload, a success alert is displayed
 * and the active modal is closed. Upload failures are reported through
 * the application's global alert system.
 *
 * @returns {JSX.Element} A profile picture upload form.
 *
 * @example
 * <UploadProfilePicture />
 */
const UploadProfilePicture = () => {
  const { userId } = useParams()
  const { setAlertActive, setModalInactive } = useAppContext()
  const [ uploadProfilePicture ] = useUploadProfilePictureMutation()
  const { register, handleSubmit } = useForm<FormValues>()
/**
 * Handles submission of the profile picture upload form.
 *
 * Extracts the first selected file, validates that a file was provided,
 * creates a `FormData` payload, and submits it to the profile picture
 * upload endpoint.
 *
 * On success, the user is notified and the modal is closed. If the upload
 * fails, the returned error message is displayed through the global alert
 * system.
 *
 * @param {Record<string, FileList>} data - Form data containing the
 * selected profile picture.
 * @returns {Promise<void>} A promise that resolves after the upload flow
 * has completed.
 */
  const onSubmit = async (data:FormValues) => {
    try {
      const file = data.profilePicture?.[0]
      if (!file) {
        setAlertActive('Please select a profile picture', 'error')
        return
      }
      const formData = new FormData()
      formData.append('profilePicture', file)
      await uploadProfilePicture({ userId, formData }).unwrap()
      setAlertActive('Enjoy your new profile picture', 'success')
      setModalInactive()
    } catch (error: unknown) {
      const err = error as {
        data?: {
          message?: string
        }
        error?: string
      }
      setAlertActive( err.data?.message ?? err.error ?? 'Failed to upload profile picture', 'error' )
    }
  }
  return (
    <FlexColumn component='form' sx={{
      padding: '0 1rem 1.5rem 1rem'
    }} onSubmit={handleSubmit(onSubmit)}>
      <h2>Upload Profile Picture</h2>
      <span>Select a new picture below</span>
      <input
        type="file"
        accept="image/*"
        {...register('profilePicture')}
      />
      <Button>
        <MdPhoto fontSize='16px' />
        <span>Upload picture</span>
      </Button>
    </FlexColumn>
  )
}

export default UploadProfilePicture