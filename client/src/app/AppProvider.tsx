import { useReducer } from 'react'
import { AppContext } from './AppContext'
import AppReducer from './AppReducer'
/**
 * Props accepted by the {@link AppProvider} component.
 *
 * @property {React.ReactNode} children - React elements rendered within the
 * application context provider.
 */
type Props = {
  children: React.ReactNode
}
/**
 * Provides global application state and state-management actions to
 * descendant React components through {@link AppContext}.
 *
 * The provider manages the application's search, modal, menu, and alert
 * state using React's `useReducer` hook. It exposes both the current state
 * and helper functions for triggering the supported UI state transitions.
 *
 * Alert messages are automatically dismissed after 3.64 seconds when
 * activated through {@link setAlertActive}. Alerts can also be dismissed
 * manually using {@link setAlertInactive}.
 *
 * @param {Props} props - Component props.
 * @param {React.ReactNode} props.children - React elements that should have
 * access to the application context.
 *
 * @returns {JSX.Element} A context provider containing the supplied children.
 *
 * @example
 * <AppProvider>
 *   <App />
 * </AppProvider>
 */
export const AppProvider = ({ children }:Props) => {
/**
 * Initial state for the application's global UI state.
 *
 * Search and menu interfaces start inactive, while modal and alert
 * payloads start without an active value.
 */
  const initialState = {
    search: false,
    modal: null,
    menu: false,
    alert: null,
  }
  const [state, dispatch] = useReducer(AppReducer, initialState)
/**
 * Activates the application's search interface.
 *
 * Dispatches the `SET_SEARCH_ACTIVE` action to the application reducer.
 *
 * @returns {void}
 */
  const setSearchActive = () => {
    dispatch({
      type: 'SET_SEARCH_ACTIVE',
      payload: null
    })
  }
/**
 * Deactivates the application's search interface.
 *
 * Dispatches the `SET_SEARCH_INACTIVE` action to the application reducer.
 *
 * @returns {void}
 */
  const setSearchInactive = () => {
    dispatch({
      type: 'SET_SEARCH_INACTIVE',
      payload: null
    })
  }
/**
 * Activates the application's modal with the supplied message and type.
 *
 * @param {string} message - Message to display within the modal.
 * @param {string} type - Type or variant used to determine how the modal
 * should be presented.
 *
 * @returns {void}
 *
 * @example
 * setModalActive('Are you sure you want to delete your account?', 'warning')
 */
  const setModalActive = (message:string, type:string) => {
    dispatch({
      type: 'SET_MODAL_ACTIVE',
      payload: {
        message,
        type
      }
    })
  }
/**
 * Deactivates the currently active modal.
 *
 * @returns {void}
 */
  const setModalInactive = () => {
    dispatch({
      type: 'SET_MODAL_INACTIVE',
      payload: null
    })
  }
/**
 * Activates the application's menu.
 *
 * @returns {void}
 */
  const setMenuActive = () => {
    dispatch({
      type: 'SET_MENU_ACTIVE',
      payload: null
    })
  }
/**
 * Deactivates the application's menu.
 *
 * @returns {void}
 */
  const setMenuInactive = () => {
    dispatch({
      type: 'SET_MENU_INACTIVE',
      payload: null
    })
  }
/**
 * Activates an application alert and schedules it to be automatically
 * dismissed after 3.64 seconds.
 *
 * The alert is immediately dispatched with the supplied message and type.
 * A delayed `SET_ALERT_INACTIVE` action is then dispatched to remove the
 * alert after the timeout expires.
 *
 * @param {string} message - Message to display in the alert.
 * @param {string} type - Type or variant used to determine how the alert
 * should be presented.
 *
 * @returns {void}
 *
 * @example
 * setAlertActive('Your changes have been saved.', 'success')
 */
  const setAlertActive = (message:string, type:string) => {
    dispatch({
      type: 'SET_ALERT_ACTIVE',
      payload: {
        message,
        type
      }
    })
    setTimeout(() => dispatch({
      type: 'SET_ALERT_INACTIVE',
      payload: null
    }), 3640)
  }
/**
 * Immediately deactivates the currently active alert.
 *
 * @returns {void}
 */
  const setAlertInactive = () => {
    dispatch({
      type: 'SET_ALERT_INACTIVE',
      payload: null
    })
  }
  return (
    <AppContext.Provider value={{
      state,
      setSearchActive,
      setSearchInactive,
      setModalActive,
      setModalInactive,
      setMenuActive,
      setMenuInactive,
      setAlertActive,
      setAlertInactive,
      dispatch
    }}>
      {children}
    </AppContext.Provider>
  )
}