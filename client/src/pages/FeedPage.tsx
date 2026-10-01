import { FlexColumn } from '../components/utils/FlexColumn'
import MainContainer from '../components/layout/MainContainer'
import Button from '../components/shared/buttons/Button'
import { MdAdd } from 'react-icons/md'
import { useAppContext } from '../hooks/useAppContext'
import { useSelector } from 'react-redux'
import type { AuthStateType } from '../store'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useGetBlogsQuery } from '../api/blogApiSlice'
import Spinner from '../components/shared/Spinner'
import BlogFeed from '../components/shared/BlogFeed'

const FeedPage = () => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const navigate = useNavigate()
  useEffect(() => {
    if (!userInfo) {
      navigate('/sign-in')
    }
  }, [navigate, userInfo])
  const { setModalActive } = useAppContext()
  const {
    data,
    isLoading,
    isError
  } = useGetBlogsQuery(userInfo.user._id)
  if (isLoading) {
    return (
      <MainContainer>
        <Spinner />
      </MainContainer>
    )
  }
  if (isError) {
    return (
      <MainContainer>
        <span>Failed to load blogs</span>
      </MainContainer>
    )
  }
  console.log(data.blogs)
  return (
    <MainContainer>
      <FlexColumn component='div' sx={{
        alignItems: 'center'
      }}>
        <Button onClick={() => setModalActive('', 'create-blog')} sx={{
          margin: '1rem 0'
        }}>
          <MdAdd fontSize='1rem' />
          <span>Create blog</span>
        </Button>
        <BlogFeed blogs={data.blogs} />
      </FlexColumn>
    </MainContainer>
  )
}

export default FeedPage