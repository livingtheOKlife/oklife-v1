import { useForm } from 'react-hook-form'
import { FlexColumn } from '../../utils/FlexColumn'
import { FormControl } from '../../shared/forms/utils/FormControl'
import FormError from '../../shared/forms/utils/FormError'
import FormButton from '../../shared/forms/utils/FormButton'
import { MdAddAPhoto, MdClose, MdSend } from 'react-icons/md'
import { useSelector } from 'react-redux'
import type { AuthStateType } from '../../../store'
import { useCreateBlogMutation, useCreateBlogWithImagesMutation } from '../../../api/blogApiSlice'
import { useAppContext } from '../../../hooks/useAppContext'
import { useState } from 'react'
import IconButton from '../../shared/buttons/IconButton'
import { Box } from '@mui/material'

type FormValues = {
  caption: string
  images: FileList
}

const CreateBlog = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const [ addImages, setAddImages ] = useState(false)
  const { setAlertActive, setModalInactive } = useAppContext()
  const [ createBlog, { isLoading: isLoadingWithoutImages } ] = useCreateBlogMutation()
  const [ createBlogWithImages, { isLoading: isLoadingWithImages } ] = useCreateBlogWithImagesMutation()
  const {
    register,
    formState: { errors },
    handleSubmit
  } = useForm<FormValues>({
    defaultValues: {
      caption: '',
    },
    mode: 'all'
  })
  const onSubmitWithoutImages = async (data:FormValues) => {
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
  const onSubmitWithImages = async (data: FormValues) => {
  try {
    if (!data.images || data.images.length === 0) {
      setAlertActive('Please select at least one image', 'error')
      return
    }
    const formData = new FormData()
    formData.append('caption', data.caption)
    for (let i = 0; i < data.images.length; i++) {
      formData.append('images', data.images[i])
    }
    await createBlogWithImages({
      userId: userInfo.user._id,
      data: formData
    }).unwrap()
    setAlertActive('Blog uploaded successfully', 'success')
    setModalInactive()
  } catch (error: unknown) {
    const err = error as {
      data?: {
        message?: string
      }
      error?: string
    }
    setAlertActive(
      err.data?.message ?? err.error ?? 'Failed to upload blog',
      'error'
    )
  }
}
  return (
    <FlexColumn component='form' sx={{
      padding: '0 1rem 1.5rem 1rem'
    }} onSubmit={addImages ? handleSubmit(onSubmitWithImages) : handleSubmit(onSubmitWithoutImages)}>
      <FormControl component='div' sx={{
        textAlign: 'center'
      }}>
        <h2>Create Blog</h2>
        <span>What's on your mind?</span>
      </FormControl>
      {
        addImages ? 
          <Box component='div' style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <input
              type="file"
              accept="image/*"
              multiple
              {...register('images')}
            />
            <IconButton type='button' onClick={() => setAddImages(!addImages)}>
              <MdClose />
            </IconButton>
          </Box>
        : <Box component='div' style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span>Add photos</span>
            <IconButton type='button' onClick={() => setAddImages(!addImages)}>
              <MdAddAPhoto fontSize='16px' />
            </IconButton>
          </Box>
      }
      <FormControl component='div'>
      <input type='text' placeholder='Choose a caption' {
        ...register('caption', {
          required: { value: true, message: 'Please write something' },
        })
      } style={{
        
      }} />
      {
        errors.caption && <FormError>{errors.caption.message}</FormError>
      }
    </FormControl>
    <FormButton isLoading={addImages ? isLoadingWithImages : isLoadingWithoutImages}>
      <MdSend fontSize='1rem' />
      <span>Post blog</span>
    </FormButton>
    </FlexColumn>
  )
}

export default CreateBlog