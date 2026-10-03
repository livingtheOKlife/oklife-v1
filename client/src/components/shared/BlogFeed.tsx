import { FlexColumn } from '../utils/FlexColumn'
import Blog from './blogs/Blog'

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
  createdAt: string
  user: User
}

type Props = {
  blogs: BlogData[]
}

const BlogFeed = (props: Props) => {
  const blogs = [...props.blogs].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  return (
    <FlexColumn component='ul' style={{
      alignSelf: 'center',
      gap: '1rem',
      height: '100%',
      width: '100%',
      maxWidth: '444px',
      margin: '0 1rem'
    }}>
      {
        blogs.map((blog) => (
          <Blog blog={blog} key={blog._id} />
        ))
      }
    </FlexColumn>
  )
}

export default BlogFeed