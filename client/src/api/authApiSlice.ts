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
        url: '/api/auth/sign-out',
        method: 'POST',
      }),
    }),
    signIn: builder.mutation({
      query: (data) => ({
        url: '/api/auth/sign-in',
        method: 'POST',
        body: data
      })
    }),
    verifyEmail: builder.mutation({
      query: (data) => ({
        url: '/api/auth/verify-email',
        method: 'POST',
        body: data
      })
    }),
    resendVerificationEmail: builder.mutation({
      query: (data) => ({
        url: '/api/auth/resend-verification-email',
        method: 'POST',
        body: data
      })
    }),
    forgotPassword: builder.mutation({
      query: (data) => ({
        url: '/api/auth/forgot-password',
        method: 'POST',
        body: data
      })
    }),
    resetPassword: builder.mutation({
      query: (data) => ({
        url: `/api/auth/reset-password/${data.token}`,
        method: 'POST',
        body: data
      })
    }),
    updatePassword: builder.mutation({
      query: (data) => ({
        url: '/api/auth/update-password',
        method: 'POST',
        body: data
      })
    })
  })
})

export const {
  useCreateAccountMutation,
  useForgotPasswordMutation,
  useResendVerificationEmailMutation,
  useResetPasswordMutation,
  useSignInMutation,
  useSignOutMutation,
  useUpdatePasswordMutation,
  useVerifyEmailMutation
} = authApiSlice