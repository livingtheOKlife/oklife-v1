import { Card } from '../../utils/Card'
import { useState } from 'react'
import BlogHeader from './BlogHeader'
import BlogMain from './BlogMain'
import BlogFooter from './BlogFooter'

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
  const [ edit, setEdit ] = useState(false)
  return (
    <Card component='li'>
      <BlogHeader blog={props.blog} edit={edit} setEdit={setEdit} />
      <BlogMain blog={props.blog} edit={edit} setEdit={setEdit} />
      <BlogFooter blog={props.blog} />
    </Card>
  )
}

export default Blog