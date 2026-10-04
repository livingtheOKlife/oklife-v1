import { Box, useMediaQuery } from '@mui/material'
import Button from '../buttons/Button'
import { MdSave } from 'react-icons/md'
import { useUpdateBlogMutation } from '../../../api/blogApiSlice'
import { useAppContext } from '../../../hooks/useAppContext'
import { useForm } from 'react-hook-form'
import BlogGallery from './BlogGallery'

type FormValues = {
  caption: string
}

type User = {
  _id: string
  firstName: string
  profilePicture: string
  surname: string
  username: string
  isEmailVerified: boolean
}

type Blog = {
  _id: string
  caption: string
  images: string[]
  likes: string[]
  user: User
}

type Props = {
  blog: Blog
  edit: boolean
  setEdit: (active: boolean) => void
}

const BlogMain = (props: Props) => {
  const [ updateBlog, { isLoading:isLoading } ] = useUpdateBlogMutation()
  const { setAlertActive } = useAppContext()
  const darkMode = useMediaQuery('(prefers-color-scheme: dark')
  const {
    register,
    getValues,
    handleSubmit
  } = useForm<FormValues>({
    defaultValues: {
      caption: props.blog.caption
    }
  })
  const onSubmit = async () => {
    try {
      await updateBlog({
        blogId: props.blog._id,
        userId: props.blog.user._id,
        data: {
          caption: getValues('caption')
        }
      })
      props.setEdit(!props.edit)
      setAlertActive('Blog updated successfully', 'success')
    } catch (error:unknown) {
      const err = error as {
        data?: {
          message?: string
        }
        error?: string
      }
      setAlertActive(err.data?.message ?? err.error ?? 'Failed to update blog', 'error')
    }
  }
  return (
    <Box component={props.edit ? 'form' : 'section'} sx={{
      display:'flex',
      flexDirection: 'column',
      gap: '0.5rem',
      padding: '0.75rem',
      borderTop: darkMode ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid rgba(0, 0, 0, 0.06)',
      borderBottom: darkMode ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid rgba(0, 0, 0, 0.06)'
    }} onSubmit={handleSubmit(onSubmit)}>
      {
        props.blog.images.length > 0 && <BlogGallery blog={props.blog} />
      }
      {
        !props.edit ? <span>{props.blog.caption}</span>
        : <>
          <input type="text" {...register('caption')} />
          <Button isLoading={isLoading}>
            <MdSave fontSize='1rem' />
            <span>Save</span>
          </Button>
        </>
      }
    </Box>
  )
}

export default BlogMain