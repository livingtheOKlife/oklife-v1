import { FlexColumn } from '../utils/FlexColumn'
import Blog from './Blog'

type User = {
  _id: string
  firstName: string
  profilePicture: string
  surname: string
  username: string
  isEmailVerified: boolean
}

type BlogData = {
  _id: string
  caption: string
  images: string[]
  likes: string[]
  user: User
}

type Props = {
  blogs: BlogData[]
}

const BlogFeed = (props: Props) => {
  return (
    <FlexColumn component='ul' style={{
      gap: '1rem',
      height: '100%',
      width: '100%',
      maxWidth: '444px',
      margin: '0 1rem'
    }}>
      {
        props.blogs.map((blog) => (
          <Blog blog={blog} key={blog._id} />
        ))
      }
    </FlexColumn>
  )
}

export default BlogFeed