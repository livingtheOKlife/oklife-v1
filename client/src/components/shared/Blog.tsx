import { Box } from '@mui/material'
import { Card } from '../utils/Card'
import ProfilePicture from './profile/ProfilePicture'
import ProfileName from './profile/ProfileName'
import { useNavigate } from 'react-router-dom'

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
  const navigate = useNavigate()
  return (
    <Card component='li'>
      <Box component='section' sx={{
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 0.75rem 0.5rem 0.75rem'
      }}>
        <ProfilePicture user={props.blog.user} onClick={() => navigate(`/profile/${props.blog.user._id}`)} sx={{
          height: '40px'
        }} />
        <ProfileName user={props.blog.user} sx={{
          alignItems: 'flex-start',
          margin: '0',
          fontSize: '12px'
        }} />
      </Box>
      <Box component='section' sx={{
        padding: '0.5rem 0.75rem 0.75rem 0.75rem'
      }}>
        <span>{props.blog.caption}</span>
      </Box>
    </Card>
  )
}

export default Blog