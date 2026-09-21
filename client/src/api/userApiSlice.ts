import { apiSlice } from './apiSlice'

export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getUser: builder.query({
      query: (userId) => `/api/user/${userId}`,
      providesTags: (result, error, userId) => [
        { type: 'User', id: userId }
      ]
    }),
    searchUser: builder.query({
      query: (query) => `/api/user/search-user/${encodeURIComponent(query)}`
    }),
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
    deleteUser: builder.mutation({
      query: (userId) => ({
        url: `/api/user/delete-user/${userId}`,
        method: 'DELETE',
      })
    }),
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