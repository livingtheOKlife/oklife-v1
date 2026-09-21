import { useSelector } from 'react-redux'
import { MdPerson, MdPersonAdd, MdPersonOff, MdPersonRemove } from 'react-icons/md'
import type { AuthStateType } from '../../../store'
import { useAppContext } from '../../../hooks/useAppContext'
import { 
  useFollowUserMutation,
  useUnfollowUserMutation,
  useBlockUserMutation,
  useUnblockUserMutation,
  useGetUserQuery
 } from '../../../api/userApiSlice'
import { FlexCenter } from '../../utils/FlexCenter'
import Button from '../buttons/Button'

type User = {
  _id: string
  username: string
  followers: string[]
  blockedList: string[]
}

type Props = {
  user: User
}

const ProfileControlBar = (props:Props) => {
  const { userInfo } = useSelector((state:AuthStateType) => state.auth)
  const { data } = useGetUserQuery(userInfo?.user._id ?? '', { skip: !userInfo })
  const user = userInfo ? (data?.user ?? userInfo.user) : undefined
  const isBlocked = user?.blockedList.includes(props.user._id) ?? false
  const [ followUser ] = useFollowUserMutation()
  const [ unfollowUser ] = useUnfollowUserMutation()
  const [ blockUser ] = useBlockUserMutation()
  const [ unblockUser ] = useUnblockUserMutation()
  const { setAlertActive } = useAppContext()
  const onFollow = async () => {
    try {
      await followUser({ userId: props.user._id, data: { _id: userInfo.user._id } }).unwrap()
      setAlertActive(`You now follow ${props.user.username}`, 'success')
    } catch (error: unknown) {
      const err = error as {
        data?: {
          message?: string
        }
        error?: string
      }
      setAlertActive(err.data?.message ?? err.error ?? 'Failed to update user', 'error')
    }
  }
  const onUnfollow = async () => {
    try {
      await unfollowUser({ userId: props.user._id, data: { _id: userInfo.user._id } }).unwrap()
      setAlertActive(`You have unfollowed ${props.user.username}`, 'success')
    } catch (error: unknown) {
      const err = error as {
        data?: {
          message?: string
        }
        error?: string
      }
      setAlertActive(err.data?.message ?? err.error ?? 'Failed to update user', 'error')
    }
  }
  const onBlock = async () => {
    try {
      await blockUser({ userId: props.user._id, data: { _id: userInfo.user._id } }).unwrap()
      setAlertActive(`You blocked ${props.user.username}`, 'success')
    } catch (error: unknown) {
      const err = error as {
        data?: {
          message?: string
        }
        error?: string
      }
      setAlertActive(err.data?.message ?? err.error ?? 'Failed to update user', 'error')
    }
  }
  const onUnblock = async () => {
    try {
      await unblockUser({ userId: props.user._id, data: { _id: userInfo.user._id } }).unwrap()
      setAlertActive(`You unblocked ${props.user.username}`, 'success')
    } catch (error: unknown) {
      const err = error as {
        data?: {
          message?: string
        }
        error?: string
      }
      setAlertActive(err.data?.message ?? err.error ?? 'Failed to update user', 'error')
    }
  }
  return userInfo &&
    <FlexCenter component='div' sx={{
      gap: '1rem'
    }}>
      {
        !props.user.followers.includes(userInfo.user._id) ? 
          <Button onClick={onFollow}>
            <MdPersonAdd fontSize='1rem' />
            <span>Follow</span>
          </Button>
        : <Button onClick={onUnfollow}>
            <MdPersonRemove fontSize='1rem' />
            <span>Unfollow</span>
          </Button>
      }
      {
        !isBlocked ?
          <Button type="alert" onClick={onBlock}>
            <MdPersonOff fontSize="1rem" />
            <span>Block</span>
          </Button>
        : <Button onClick={onUnblock}>
            <MdPerson fontSize="1rem" />
            <span>Unblock</span>
          </Button>
      }
    </FlexCenter>
}

export default ProfileControlBar