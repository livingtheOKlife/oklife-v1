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
/**
 * Represents the user data required by the profile control bar.
 *
 * @property {string} _id - Unique identifier of the user.
 * @property {string} username - Username displayed in follow/block alerts.
 * @property {string[]} followers - IDs of users currently following this user.
 * @property {string[]} blockedList - IDs of users currently blocked by this user.
 */
type User = {
  _id: string
  username: string
  followers: string[]
  blockedList: string[]
}
/**
 * Props accepted by the {@link ProfileControlBar} component.
 *
 * @property {User} user - The profile user whose follow and block controls
 * should be displayed.
 */
type Props = {
  user: User
}
/**
 * Renders controls for following, unfollowing, blocking, and unblocking
 * another user's profile.
 *
 * The component retrieves the authenticated user's latest profile data to
 * determine whether the displayed user is currently blocked. Follow and block
 * actions are performed through RTK Query mutations and provide feedback
 * through the application's alert system.
 *
 * The follow button changes between "Follow" and "Unfollow" depending on
 * whether the authenticated user's ID is present in the target user's
 * followers list.
 *
 * Likewise, the block button changes between "Block" and "Unblock" depending
 * on whether the target user's ID is present in the authenticated user's
 * blocked list.
 *
 * The component renders nothing when there is no authenticated user.
 *
 * @param {Props} props - Component properties.
 * @returns {JSX.Element | undefined} The profile control bar containing
 * follow/unfollow and block/unblock controls, or undefined when the user is
 * not authenticated.
 */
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
/**
 * Follows the target user using the authenticated user's ID.
 *
 * On success, a success alert is displayed identifying the followed user.
 * If the request fails, the API error message is displayed when available,
 * with a fallback message used when no API error message is provided.
 *
 * @returns {Promise<void>} A promise that resolves when the follow request
 * has completed.
 */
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
/**
 * Unfollows the target user using the authenticated user's ID.
 *
 * On success, a success alert is displayed confirming that the target user
 * has been unfollowed. If the request fails, the API error message is
 * displayed when available.
 *
 * @returns {Promise<void>} A promise that resolves when the unfollow request
 * has completed.
 */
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
/**
 * Blocks the target user using the authenticated user's ID.
 *
 * On success, a success alert is displayed confirming that the target user
 * has been blocked. If the request fails, the API error message is displayed
 * when available, with a fallback message otherwise.
 *
 * @returns {Promise<void>} A promise that resolves when the block request
 * has completed.
 */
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
/**
 * Removes the block from the target user using the authenticated user's ID.
 *
 * On success, a success alert is displayed confirming that the target user
 * has been unblocked. If the request fails, the API error message is
 * displayed when available, with a fallback message otherwise.
 *
 * @returns {Promise<void>} A promise that resolves when the unblock request
 * has completed.
 */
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