import { apiSlice } from './apiSlice'

export const blogApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createBlog: builder.mutation({
      query: (data) => ({
        url: `/api/blog/create-blog`,
        method: 'POST',
        body: data
      }),
      invalidatesTags: (result, error, { userId }) => [
        { type: 'User', id: userId },
        { type: 'Blog', id: userId }
      ]
    })
  })
})

export const { useCreateBlogMutation } = blogApiSlice