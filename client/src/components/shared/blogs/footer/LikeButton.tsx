import { MdThumbUp } from 'react-icons/md'
import Button from '../../buttons/Button'
import { useAppContext } from '../../../../hooks/useAppContext'
import { useLikeBlogMutation } from '../../../../api/blogApiSlice'
import { useSelector } from 'react-redux'
import type { AuthStateType } from '../../../../store'

type Blog = {
  _id: string
  likes: string[]
}

type Props = {
  blog: Blog
}

const LikeButton = (props: Props) => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const { setAlertActive } = useAppContext()
  const [ likeBlog, { isLoading } ] = useLikeBlogMutation()
  const onLike = async () => {
    try {
      await likeBlog({ blogId: props.blog._id, data: { userId: userInfo.user._id } }).unwrap()
      setAlertActive('Post liked successfully', 'success')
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
    <Button isLoading={isLoading} onClick={onLike}>
      <MdThumbUp fontSize='16px' />
      <span>{props.blog.likes.length > 0 && props.blog.likes.length}</span>
    </Button>
  )
}

export default LikeButton