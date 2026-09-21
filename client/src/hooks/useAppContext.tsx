import { useContext } from 'react'
import { AppContext } from '../app/AppContext'
/**
 * Provides access to the application's shared context.
 *
 * Retrieves the current value from {@link AppContext} and ensures that the
 * hook is used within an `AppContextProvider`.
 *
 * @returns The current application context value.
 *
 * @throws {Error} If the hook is used outside of an `AppContextProvider`.
 *
 * @example
 * ```tsx
 * const MyComponent = () => {
 *   const { setAlertActive } = useAppContext()
 *
 *   return (
 *     <button onClick={() => setAlertActive('Success!', 'success')}>
 *       Show alert
 *     </button>
 *   )
 * }
 * ```
 */
export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within an AppContextProvider')
  }
  return context
}