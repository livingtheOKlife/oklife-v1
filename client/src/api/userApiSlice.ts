import { apiSlice } from './apiSlice'
/**
 * RTK Query API slice containing user-related queries and mutations.
 *
 * Extends the shared {@link apiSlice} with endpoints for retrieving,
 * searching, updating, and deleting users, as well as managing social
 * relationships and uploading profile and banner images.
 *
 * User-specific cache entries use the `User` tag type so that mutations
 * can invalidate affected users and cause subscribed queries to refetch
 * when necessary.
 *
 * @see {@link https://redux-toolkit.js.org/rtk-query/api/created-api/injectEndpoints|RTK Query injectEndpoints}
 */
export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
/**
 * Retrieves a user by their unique user ID.
 *
 * The returned user is cached using a `User` tag associated with the
 * requested user ID.
 *
 * @param {string} userId - Unique identifier of the user to retrieve.
 * @returns {Object} RTK Query query definition for retrieving the user.
 *
 * @example
 * const { data, isLoading, error } = useGetUserQuery(userId)
 */
    getUser: builder.query({
      query: (userId) => `/api/user/${userId}`,
      providesTags: (result, error, userId) => [
        { type: 'User', id: userId }
      ]
    }),
/**
 * Searches for users by username.
 *
 * The search query is URL-encoded before being appended to the API
 * request URL.
 *
 * @param {string} query - Username or search term to look up.
 * @returns {Object} RTK Query query definition for searching users.
 *
 * @example
 * const { data, isLoading } = useSearchUserQuery('john')
 */
    searchUser: builder.query({
      query: (query) => `/api/user/search-user/${encodeURIComponent(query)}`
    }),
/**
 * Updates a user's account information.
 *
 * The `userId` identifies the user being updated, while the remaining
 * properties in `data` are sent as the request body.
 *
 * @param {Object} data - User update data.
 * @param {string} data.userId - Unique identifier of the user to update.
 * @returns {Object} RTK Query mutation definition for updating the user.
 *
 * @example
 * const [updateUser] = useUpdateUserMutation()
 *
 * await updateUser({
 *   userId: '64f123456789abcdef012345',
 *   username: 'newUsername',
 * })
 */
    updateUser: builder.mutation({
      query: (data) => ({
        url: `/api/user/update-user/${data.userId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { userId }) => [
        { type: 'User', id: userId }
      ]
    }),
/**
 * Uploads a new profile picture for a user.
 *
 * The image data must be provided as a `FormData` instance. The affected
 * user's cache entry is invalidated after the mutation completes so
 * subscribed queries can receive the updated profile information.
 *
 * @param {Object} data - Profile picture upload data.
 * @param {string} data.userId - Unique identifier of the user whose
 * profile picture is being updated.
 * @param {FormData} data.formData - Multipart form data containing the
 * profile picture file.
 * @returns {Object} RTK Query mutation definition for uploading the
 * profile picture.
 *
 * @example
 * const [uploadProfilePicture] = useUploadProfilePictureMutation()
 *
 * const formData = new FormData()
 * formData.append('profilePicture', file)
 *
 * await uploadProfilePicture({
 *   userId: '64f123456789abcdef012345',
 *   formData,
 * })
 */
    uploadProfilePicture: builder.mutation({
      query: ({ userId, formData }) => ({
        url: `/api/user/upload-profile-picture/${userId}`,
        method: 'PUT',
        body: formData
      }),
      invalidatesTags: (result, error, { userId }) => [
        { type: 'User', id: userId }
      ]
    }),
/**
 * Uploads a new banner picture for a user.
 *
 * The image data must be provided as a `FormData` instance. The affected
 * user's cache entry is invalidated after the mutation completes so
 * subscribed queries can receive the updated banner information.
 *
 * @param {Object} data - Banner picture upload data.
 * @param {string} data.userId - Unique identifier of the user whose
 * banner picture is being updated.
 * @param {FormData} data.formData - Multipart form data containing the
 * banner picture file.
 * @returns {Object} RTK Query mutation definition for uploading the
 * banner picture.
 *
 * @example
 * const [uploadBannerPicture] = useUploadBannerPictureMutation()
 *
 * const formData = new FormData()
 * formData.append('bannerPicture', file)
 *
 * await uploadBannerPicture({
 *   userId: '64f123456789abcdef012345',
 *   formData,
 * })
 */
    uploadBannerPicture: builder.mutation({
      query: ({ userId, formData }) => ({
        url: `/api/user/upload-banner-picture/${userId}`,
        method: 'PUT',
        body: formData
      }),
      invalidatesTags: (result, error, { userId }) => [
        { type: 'User', id: userId }
      ]
    }),
/**
 * Permanently deletes a user account.
 *
 * @param {string} userId - Unique identifier of the user to delete.
 * @returns {Object} RTK Query mutation definition for deleting the user.
 *
 * @example
 * const [deleteUser] = useDeleteUserMutation()
 *
 * await deleteUser(userId)
 */
    deleteUser: builder.mutation({
      query: (userId) => ({
        url: `/api/user/delete-user/${userId}`,
        method: 'DELETE',
      })
    }),
/**
 * Follows another user.
 *
 * Sends the target user's ID in the URL and the current user's
 * identifying data in the request body. Both users' cached data are
 * invalidated after the mutation.
 *
 * @param {Object} data - Follow request data.
 * @param {string} data.userId - Unique identifier of the user to follow.
 * @param {Object} data.data - Request body containing the current user's
 * information.
 * @param {string} data.data._id - Unique identifier of the current user.
 * @returns {Object} RTK Query mutation definition for following a user.
 *
 * @example
 * const [followUser] = useFollowUserMutation()
 *
 * await followUser({
 *   userId: '64f123456789abcdef012345',
 *   data: {
 *     _id: '64f987654321fedcba654321',
 *   },
 * })
 */
    followUser: builder.mutation({
      query: ({ userId, data }) => ({
        url: `/api/user/follow-user/${userId}`,
        method: 'POST',
        body: data
      }),
      invalidatesTags: (_result, _error, { userId, data }) => [
        { type: 'User', id: userId },
        { type: 'User', id: data._id },
      ]
    }),
/**
 * Removes an existing follow relationship with another user.
 *
 * Invalidates the cached data for both the target user and the current
 * user so their follower/following information can be refreshed.
 *
 * @param {Object} data - Unfollow request data.
 * @param {string} data.userId - Unique identifier of the user to unfollow.
 * @param {Object} data.data - Request body containing the current user's
 * information.
 * @param {string} data.data._id - Unique identifier of the current user.
 * @returns {Object} RTK Query mutation definition for unfollowing a user.
 *
 * @example
 * const [unfollowUser] = useUnfollowUserMutation()
 *
 * await unfollowUser({
 *   userId: '64f123456789abcdef012345',
 *   data: {
 *     _id: '64f987654321fedcba654321',
 *   },
 * })
 */
    unfollowUser: builder.mutation({
      query: ({ userId, data }) => ({
        url: `/api/user/unfollow-user/${userId}`,
        method: 'POST',
        body: data
      }),
      invalidatesTags: (_result, _error, { userId, data }) => [
        { type: 'User', id: userId },
        { type: 'User', id: data._id },
      ]
    }),
/**
 * Blocks another user.
 *
 * Sends the target user's ID in the URL and the current user's
 * identifying data in the request body. Both users' cached data are
 * invalidated so their relationship information can be refreshed.
 *
 * @param {Object} data - Block request data.
 * @param {string} data.userId - Unique identifier of the user to block.
 * @param {Object} data.data - Request body containing the current user's
 * information.
 * @param {string} data.data._id - Unique identifier of the current user.
 * @returns {Object} RTK Query mutation definition for blocking a user.
 *
 * @example
 * const [blockUser] = useBlockUserMutation()
 *
 * await blockUser({
 *   userId: '64f123456789abcdef012345',
 *   data: {
 *     _id: '64f987654321fedcba654321',
 *   },
 * })
 */
    blockUser: builder.mutation({
      query: ({ userId, data }) => ({
        url: `/api/user/block-user/${userId}`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: (_result, _error, { userId, data }) => [
        { type: 'User', id: userId },
        { type: 'User', id: data._id },
      ],
    }),
/**
 * Removes another user from the current user's block list.
 *
 * Invalidates the cached data for both the target user and the current
 * user so their relationship information can be refreshed.
 *
 * @param {Object} data - Unblock request data.
 * @param {string} data.userId - Unique identifier of the user to unblock.
 * @param {Object} data.data - Request body containing the current user's
 * information.
 * @param {string} data.data._id - Unique identifier of the current user.
 * @returns {Object} RTK Query mutation definition for unblocking a user.
 *
 * @example
 * const [unblockUser] = useUnblockUserMutation()
 *
 * await unblockUser({
 *   userId: '64f123456789abcdef012345',
 *   data: {
 *     _id: '64f987654321fedcba654321',
 *   },
 * })
 */
    unblockUser: builder.mutation({
      query: ({ userId, data }) => ({
        url: `/api/user/unblock-user/${userId}`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: (_result, _error, { userId, data }) => [
        { type: 'User', id: userId },
        { type: 'User', id: data._id },
      ],
    })
  }),
})
/**
 * React hooks generated by the user API slice.
 *
 * These hooks provide access to the user queries and mutations defined
 * above, including their loading, success, error, and request state.
 */
export const {
  useBlockUserMutation,
  useDeleteUserMutation,
  useFollowUserMutation,
  useGetUserQuery,
  useSearchUserQuery,
  useUnfollowUserMutation,
  useUnblockUserMutation,
  useUpdateUserMutation,
  useUploadBannerPictureMutation,
  useUploadProfilePictureMutation
} = userApiSlice