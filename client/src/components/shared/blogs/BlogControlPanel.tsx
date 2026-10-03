import { Box } from '@mui/material'
import IconButton from '../buttons/IconButton'
import { MdDelete, MdEdit, MdEditOff } from 'react-icons/md'
import { useDeleteBlogMutation } from '../../../api/blogApiSlice'
import { useAppContext } from '../../../hooks/useAppContext'

type Props = {
  id: string
  edit: boolean
  setEdit: (active: boolean) => void
}

const BlogControlPanel = (props: Props) => {
  const [ deleteBlog ] = useDeleteBlogMutation()
  const { setAlertActive } = useAppContext()
  const onDelete = async () => {
    try {
      await deleteBlog({
        blogId: props.id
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
  return (
    <Box component='div' sx={{
      display: 'flex',
      gap: '0.5rem'
    }}>
      <IconButton onClick={onDelete}>
        <MdDelete />
      </IconButton>
      <IconButton onClick={() => props.setEdit(!props.edit)}>
        {
          props.edit ? <MdEditOff />
          : <MdEdit />
        }
      </IconButton>
    </Box>
  )
}

export default BlogControlPanel