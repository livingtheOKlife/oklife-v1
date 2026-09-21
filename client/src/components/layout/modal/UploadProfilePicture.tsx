import { useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { MdPhoto } from 'react-icons/md'
import { useUploadProfilePictureMutation } from '../../../api/userApiSlice'
import { useAppContext } from '../../../hooks/useAppContext'
import { FlexColumn } from '../../utils/FlexColumn'
import Button from '../../shared/buttons/Button'

const UploadProfilePicture = () => {
  const { userId } = useParams()
  const { setAlertActive, setModalInactive } = useAppContext()
  const [ uploadProfilePicture ] = useUploadProfilePictureMutation()
  const { register, handleSubmit } = useForm()
  const onSubmit = async (data) => {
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
    } catch (error: any) {
      setAlertActive(
        error.data?.message || 'Failed to upload profile picture',
        'error'
      )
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