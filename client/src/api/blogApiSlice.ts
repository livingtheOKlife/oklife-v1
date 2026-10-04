import { apiSlice } from './apiSlice'

export const blogApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createBlog: builder.mutation({
      query: (data) => ({
        url: '/api/blog/create-blog',
        method: 'POST',
        body: data
      }),
      invalidatesTags: (result, error, { data }) => [
        { type: 'User', id: data },
        { type: 'Blog', id: data }
      ]
    }),
    getBlogs: builder.query({
      query: (userId) => `/api/blog/get-blogs/${userId}`,
      providesTags: (result, error, userId) => [
        { type: 'Blog', id: userId }
      ]
    }),
    getBlogsByUser: builder.query({
      query: (userId) => `/api/blog/get-blogs-by-user/${userId}`,
      providesTags: (result, error, userId) => [
        { type: 'User', id: userId },
        { type: 'Blog', id: userId }
      ]
    }),
    updateBlog: builder.mutation({
      query: ({ blogId, data }) => ({
        url: `/api/blog/update-blog/${blogId}`,
        method: 'PUT',
        body: data
      }),
      invalidatesTags: (result, error, { userId, blogId }) => [
        { type: 'Blog', id: blogId },
        { type: 'Blog', id: userId }
      ]
    }),
    deleteBlog: builder.mutation({
      query: ({ blogId }) => ({
        url: `/api/blog/delete-blog/${blogId}`,
        method: 'DELETE'
      }),
      invalidatesTags: (result, error, { userId, blogId }) => [
        { type: 'Blog', id: blogId },
        { type: 'Blog', id: userId }
      ]
    }),
    createBlogWithImages: builder.mutation({
      query: ({ userId, data }) => ({
        url: `/api/blog/create-blog/${userId}`,
        method: 'POST',
        body: data
      }),
      invalidatesTags: (result, error, { userId }) => [
        { type: 'Blog', id: userId }
      ]
    }),
    likeBlog: builder.mutation({
      query: ({ blogId, data }) => ({
        url: `/api/blog/like-blog/${blogId}`,
        method: 'POST',
        body: data
      }),
      invalidatesTags: (result, error, { blogId, userId }) => [
        { type: 'Blog', id: blogId },
        { type: 'Blog', id: userId }
      ]
    }),
    unlikeBlog: builder.mutation({
      query: ({ blogId, data }) => ({
        url: `/api/blog/unlike-blog/${blogId}`,
        method: 'POST',
        body: data
      }),
      invalidatesTags: (result, error, { blogId, userId }) => [
        { type: 'Blog', id: blogId },
        { type: 'Blog', id: userId }
      ]
    })
  })
})

export const {
  useCreateBlogMutation,
  useCreateBlogWithImagesMutation,
  useDeleteBlogMutation,
  useGetBlogsQuery,
  useGetBlogsByUserQuery,
  useLikeBlogMutation,
  useUnlikeBlogMutation,
  useUpdateBlogMutation
} = blogApiSlice