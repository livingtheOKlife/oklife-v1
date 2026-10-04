import { Box } from '@mui/material'
import LikeButton from './footer/LikeButton'

type Blog = {
  _id: string
  likes: string[]
}

type Props = {
  blog: Blog
}

const BlogFooter = (props: Props) => {
  return (
    <Box component='section' sx={{
      display: 'flex'
    }}>
      <LikeButton blog={props.blog} />
    </Box>
  )
}

export default BlogFooter