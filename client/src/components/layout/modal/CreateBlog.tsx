import { useForm } from 'react-hook-form'
import { FlexColumn } from '../../utils/FlexColumn'
import { FormControl } from '../../shared/forms/utils/FormControl'
import FormError from '../../shared/forms/utils/FormError'
import FormButton from '../../shared/forms/utils/FormButton'
import { MdSend } from 'react-icons/md'
import { useSelector } from 'react-redux'
import type { AuthStateType } from '../../../store'
import { useCreateBlogMutation } from '../../../api/blogApiSlice'
import { useAppContext } from '../../../hooks/useAppContext'

type FormValues = {
  caption:string
}

const CreateBlog = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const { setAlertActive, setModalInactive } = useAppContext()
  const [ createBlog, { isLoading } ] = useCreateBlogMutation()
  const {
    register,
    formState: { errors },
    handleSubmit
  } = useForm<FormValues>({
    defaultValues: {
      caption: ''
    },
    mode: 'all'
  })
  const onSubmit = async (data:FormValues) => {
    try {
      await createBlog({ userId: userInfo.user._id, caption: data.caption })
      setAlertActive('Blog uploaded successfully', 'success')
      setModalInactive()
    } catch (error: unknown) {
      const err = error as {
        data?: {
          message?: string
        }
        error?: string
      }
      setAlertActive( err.data?.message ?? err.error ?? 'Failed to upload banner picture', 'error' )
    }
  }
  return (
    <FlexColumn component='form' sx={{
      padding: '0 1rem 1.5rem 1rem'
    }} onSubmit={handleSubmit(onSubmit)}>
      <FormControl component='div' sx={{
        textAlign: 'center'
      }}>
        <h2>Create Blog</h2>
        <span>What's on your mind?</span>
      </FormControl>
      <FormControl component='div'>
      <input type='text' placeholder='Choose a caption' {
        ...register('caption', {
          required: { value: true, message: 'Please write something' },
        })
      } />
      {
        errors.caption && <FormError>{errors.caption.message}</FormError>
      }
    </FormControl>
    <FormButton isLoading={isLoading}>
      <MdSend fontSize='1rem' />
      <span>Post blog</span>
    </FormButton>
    </FlexColumn>
  )
}

export default CreateBlog