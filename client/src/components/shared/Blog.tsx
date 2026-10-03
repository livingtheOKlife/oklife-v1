import { Box } from '@mui/material'
import { Card } from '../utils/Card'
import ProfilePicture from './profile/ProfilePicture'
import ProfileName from './profile/ProfileName'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import IconButton from './buttons/IconButton'
import { MdDelete, MdEdit, MdEditOff, MdSave } from 'react-icons/md'
import { useDeleteBlogMutation, useUpdateBlogMutation } from '../../api/blogApiSlice'
import { useAppContext } from '../../hooks/useAppContext'
import Button from './buttons/Button'
import type { AuthStateType } from '../../store'
import { useSelector } from 'react-redux'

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
}

const Blog = (props: Props) => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const navigate = useNavigate()
  const [ edit, setEdit ] = useState(false)
  const [ updateBlog, { isLoading:isLoading } ] = useUpdateBlogMutation()
  const [ deleteBlog ] = useDeleteBlogMutation()
  const { setAlertActive } = useAppContext()
  const {
    register,
    getValues,
    handleSubmit
  } = useForm<FormValues>({
    defaultValues: {
      caption: props.blog.caption
    }
  })
  const onDelete = async () => {
    try {
      await deleteBlog({
        blogId: props.blog._id
      })
      setAlertActive('Blog deleted successfully', 'success')
    } catch (error:unknown) {
      const err = error as {
        data?: {
          message?: string
        }
        error?: string
      }
      setAlertActive(err.data?.message ?? err.error ?? 'Failed to delete blog', 'error')
    }
  }
  const onSubmit = async () => {
    try {
      await updateBlog({
        blogId: props.blog._id,
        userId: props.blog.user._id,
        data: {
          caption: getValues('caption')
        }
      })
      setEdit(!edit)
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
    <Card component='li'>
      <Box component='section' sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 0.75rem 0.5rem 0.75rem'
      }}>
        <ProfilePicture user={props.blog.user} onClick={() => navigate(`/profile/${props.blog.user._id}`)} sx={{
          height: '40px',
          minWidth: '40px'
        }} />
        <ProfileName user={props.blog.user} sx={{
          alignItems: 'flex-start',
          width: '100%',
          margin: '0',
          fontSize: '12px'
        }} />
        {
          userInfo && userInfo.user._id === props.blog.user._id &&
            <Box component='div' sx={{
              display: 'flex',
              gap: '0.5rem'
            }}>
              <IconButton onClick={onDelete}>
                <MdDelete fontSize='1rem' />
              </IconButton>
              <IconButton onClick={() => setEdit(!edit)}>
                {
                  edit ? <MdEditOff fontSize='1rem' />
                  : <MdEdit fontSize='1rem' />
                }
              </IconButton>
            </Box>
        }
      </Box>
      <Box component={edit ? 'form' : 'div'} sx={{
        display:'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        padding: '0.5rem 0.75rem 0.75rem 0.75rem'
      }} onSubmit={handleSubmit(onSubmit)}>
        {
          !edit ? <span>{props.blog.caption}</span>
          : <>
            <input type="text" {...register('caption')} />
            <Button isLoading={isLoading}>
              <MdSave fontSize='1rem' />
              <span>Save</span>
            </Button>
          </>
        }
      </Box>
    </Card>
  )
}

export default Blog