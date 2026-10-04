import { Box, useTheme } from '@mui/material'
import IconButton from '../buttons/IconButton'
import { MdChevronLeft, MdChevronRight } from 'react-icons/md'
import { useState } from 'react'

type Blog = {
  images: string[]
}

type Props = {
  blog: Blog
}

const BlogGallery = (props: Props) => {
  const { palette } = useTheme()
  const [ currentImage, setCurrentImage ] = useState(0)
  const onPrev = () => {
    setCurrentImage((prev) => prev === 0 ? props.blog.images.length - 1 : prev - 1)
  }
  const onNext = () => {
    setCurrentImage((prev) => prev === props.blog.images.length - 1 ? 0 : prev + 1)
  }
  return props.blog.images.length === 1 ? <img src={props.blog.images[0]} />
  : <Box component='div' style={{
      position: 'relative',
      width: '100%',
      overflowX: 'hidden'
    }}>
      <img src={props.blog.images[currentImage]} style={{
        width: '100%'
      }} />
      <IconButton sx={{
        position: 'absolute',
        top: 'calc(50% - 18px)',
        left: '0.75rem',
        backgroundColor: palette.background.default
      }} onClick={onPrev}>
        <MdChevronLeft />
      </IconButton>
      <IconButton sx={{
        position: 'absolute',
        top: 'calc(50% - 18px)',
        right: '0.75rem',
        backgroundColor: palette.background.default
      }} onClick={onNext}>
        <MdChevronRight />
      </IconButton>
    </Box>
}

export default BlogGallery