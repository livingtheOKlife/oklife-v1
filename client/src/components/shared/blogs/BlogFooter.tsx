import { Box } from '@mui/material'
import LikeButton from './footer/LikeButton'
import { useSelector } from 'react-redux'
import type { AuthStateType } from '../../../store'
import UnlikeButton from './footer/UnlikeButton'

type Blog = {
  _id: string
  likes: string[]
}

type Props = {
  blog: Blog
}

const BlogFooter = (props: Props) => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  return (
    <Box component='section' sx={{
      display: 'flex'
    }}>
      {
        props.blog.likes.includes(userInfo.user._id) ? <UnlikeButton blog={props.blog} />
        : <LikeButton blog={props.blog} />
      }
    </Box>
  )
}

export default BlogFooter