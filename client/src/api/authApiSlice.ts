import { apiSlice } from './apiSlice'

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createAccount: builder.mutation({
      query: (data) => ({
        url: '/api/auth/create-account',
        method: 'POST',
        body: data
      })
    }),
    signOut: builder.mutation({
      query: () => ({
        url: `/api/auth/sign-out`,
        method: 'POST',
      }),
    }),
  })
})

export const { useCreateAccountMutation, useSignOutMutation } = authApiSlice