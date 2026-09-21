import { apiSlice } from './apiSlice'
/**
 * RTK Query API slice containing authentication-related endpoints.
 *
 * Extends the shared {@link apiSlice} with mutations for account creation,
 * authentication, email verification, and password management.
 *
 * Each mutation sends its request to the corresponding authentication
 * endpoint exposed by the backend API.
 *
 * @see {@link https://redux-toolkit.js.org/rtk-query/api/created-api/injectEndpoints|RTK Query injectEndpoints}
 */
export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
/**
 * Creates a new user account.
 *
 * @param {Object} data - Account registration data.
 * @param {string} data.username - Desired username for the new account.
 * @param {string} data.email - Email address associated with the account.
 * @param {string} data.password - Password for the new account.
 *
 * @returns {Object} RTK Query mutation definition for the account creation request.
 *
 * @example
 * const [createAccount] = useCreateAccountMutation()
 *
 * await createAccount({
 *   username: 'johndoe',
 *   email: 'john@example.com',
 *   password: 'securePassword123',
 * })
 */
    createAccount: builder.mutation({
      query: (data) => ({
        url: '/api/auth/create-account',
        method: 'POST',
        body: data
      })
    }),
/**
 * Signs the current user out of their account.
 *
 * Sends a POST request to the authentication API to terminate the
 * user's current session.
 *
 * @returns {Object} RTK Query mutation definition for the sign-out request.
 *
 * @example
 * const [signOut] = useSignOutMutation()
 *
 * await signOut()
 */
    signOut: builder.mutation({
      query: () => ({
        url: '/api/auth/sign-out',
        method: 'POST',
      }),
    }),
/**
 * Authenticates a user using their email address and password.
 *
 * @param {Object} data - User authentication credentials.
 * @param {string} data.email - Email address associated with the account.
 * @param {string} data.password - Password associated with the account.
 *
 * @returns {Object} RTK Query mutation definition for the sign-in request.
 *
 * @example
 * const [signIn] = useSignInMutation()
 *
 * await signIn({
 *   email: 'john@example.com',
 *   password: 'securePassword123',
 * })
 */
    signIn: builder.mutation({
      query: (data) => ({
        url: '/api/auth/sign-in',
        method: 'POST',
        body: data
      })
    }),
/**
 * Verifies a user's email address using a verification code.
 *
 * @param {Object} data - Email verification data.
 * @param {string} data.email - Email address being verified.
 * @param {string} data.token - Verification code sent to the user's email.
 *
 * @returns {Object} RTK Query mutation definition for the email verification request.
 *
 * @example
 * const [verifyEmail] = useVerifyEmailMutation()
 *
 * await verifyEmail({
 *   email: 'john@example.com',
 *   token: '123456',
 * })
 */
    verifyEmail: builder.mutation({
      query: (data) => ({
        url: '/api/auth/verify-email',
        method: 'POST',
        body: data
      })
    }),
/**
 * Requests a new email verification code for an unverified account.
 *
 * @param {Object} data - Data required to identify the account.
 * @param {string} data.email - Email address associated with the account.
 *
 * @returns {Object} RTK Query mutation definition for the verification
 * email request.
 *
 * @example
 * const [resendVerificationEmail] = useResendVerificationEmailMutation()
 *
 * await resendVerificationEmail({
 *   email: 'john@example.com',
 * })
 */
    resendVerificationEmail: builder.mutation({
      query: (data) => ({
        url: '/api/auth/resend-verification-email',
        method: 'POST',
        body: data
      })
    }),
/**
 * Initiates the password-reset process for a user.
 *
 * Causes the backend to generate a password-reset token and send a
 * password-reset link to the supplied email address.
 *
 * @param {Object} data - Password-reset request data.
 * @param {string} data.email - Email address associated with the account.
 *
 * @returns {Object} RTK Query mutation definition for the password-reset request.
 *
 * @example
 * const [forgotPassword] = useForgotPasswordMutation()
 *
 * await forgotPassword({
 *   email: 'john@example.com',
 * })
 */
    forgotPassword: builder.mutation({
      query: (data) => ({
        url: '/api/auth/forgot-password',
        method: 'POST',
        body: data
      })
    }),
/**
 * Resets a user's password using a password-reset token.
 *
 * The reset token is included in the request URL while the new password
 * and token are supplied in the request body.
 *
 * @param {Object} data - Password-reset data.
 * @param {string} data.token - Password-reset token received through the
 * password-reset link.
 * @param {string} data.password - New password to assign to the account.
 *
 * @returns {Object} RTK Query mutation definition for the password-reset request.
 *
 * @example
 * const [resetPassword] = useResetPasswordMutation()
 *
 * await resetPassword({
 *   token: 'abc123...',
 *   password: 'newSecurePassword123',
 * })
 */
    resetPassword: builder.mutation({
      query: (data) => ({
        url: `/api/auth/reset-password/${data.token}`,
        method: 'POST',
        body: data
      })
    }),
/**
 * Updates the password for an existing user.
 *
 * The request supplies the user's current password for verification
 * alongside the new password that should replace it.
 *
 * @param {Object} data - Password update data.
 * @param {string} data.email - Email address associated with the account.
 * @param {string} data.currentPassword - User's existing password.
 * @param {string} data.newPassword - New password for the account.
 *
 * @returns {Object} RTK Query mutation definition for the password-update request.
 *
 * @example
 * const [updatePassword] = useUpdatePasswordMutation()
 *
 * await updatePassword({
 *   email: 'john@example.com',
 *   currentPassword: 'oldPassword123',
 *   newPassword: 'newPassword456',
 * })
 */
    updatePassword: builder.mutation({
      query: (data) => ({
        url: '/api/auth/update-password',
        method: 'POST',
        body: data
      })
    })
  })
})
/**
 * React hooks generated by the authentication API slice.
 *
 * These hooks provide access to the authentication mutations and their
 * request state, including loading, success, and error information.
 */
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