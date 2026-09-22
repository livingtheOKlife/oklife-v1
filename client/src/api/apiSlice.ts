import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
/**
 * Configures the base query used by the application's Redux Toolkit Query
 * API layer.
 *
 * The base URL is read from the `CLIENT_URL` environment variable exposed
 * through Vite's `import.meta.env` object. Individual API endpoints can
 * extend this base query with endpoint-specific paths and request
 * configuration.
 *
 * @type {import('@reduxjs/toolkit/query').BaseQueryFn}
 */
const baseQuery = fetchBaseQuery({ baseUrl: import.meta.env.CLIENT_URL })
/**
 * Central Redux Toolkit Query API slice used to define and manage
 * server-side API endpoints and their associated cache state.
 *
 * The slice is configured with a shared {@link baseQuery} and registers
 * the `User` cache tag type for invalidating and refetching user-related
 * data when corresponding mutations are introduced.
 *
 * No endpoints are defined in this slice initially. Additional endpoints
 * can be injected or added as the application's API surface grows.
 *
 * @type {import('@reduxjs/toolkit/query/react').Api}
 */
export const apiSlice = createApi({
  baseQuery,
  tagTypes: ['User', 'Blog'],
  endpoints: (builder) => ({}),
})
