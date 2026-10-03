import { Box } from '@mui/material'
import ProfilePicture from '../profile/ProfilePicture'
import ProfileName from '../profile/ProfileName'
import { useSelector } from 'react-redux'
import type { AuthStateType } from '../../../store'
import { useNavigate } from 'react-router-dom'
import BlogControlPanel from './BlogControlPanel'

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

const BlogHeader = (props: Props) => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const navigate = useNavigate()
  return (
    <Box component='section' sx={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '0.75rem'
    }}>
      <ProfilePicture user={props.blog.user} onClick={() => navigate(`/profile/${props.blog.user._id}`)} sx={{
        height: '2rem',
        minWidth: '2rem'
      }} />
      <ProfileName user={props.blog.user} sx={{
        alignItems: 'flex-start',
        width: '100%',
        margin: '0',
        fontSize: '14px'
      }} />
      {
        userInfo && userInfo.user._id === props.blog.user._id && 
          <BlogControlPanel id={props.blog._id} edit={props.edit} setEdit={props.setEdit} />
      }
    </Box>
  )
}

export default BlogHeader