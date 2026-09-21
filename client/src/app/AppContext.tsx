import React, { createContext } from 'react'
/**
 * Represents the optional payload used by modals and alerts.
 *
 * A payload contains the message to display and the type used to determine
 * how the message should be presented. `null` indicates that no payload is
 * currently active.
 */
type PayloadType = {
  message: string,
  type: string
} | null
/**
 * Represents the global application state managed by {@link AppContext}.
 *
 * @property {boolean} search - Whether the application's search interface
 * is currently active.
 * @property {PayloadType} modal - Active modal data, or `null` when no modal
 * is displayed.
 * @property {boolean} menu - Whether the application's menu is currently
 * active.
 * @property {PayloadType} alert - Active alert data, or `null` when no alert
 * is displayed.
 */
type AppType = {
  search: boolean
  modal: PayloadType
  menu: boolean
  alert: PayloadType
}
/**
 * Represents an action dispatched to the application's state reducer.
 *
 * @property {string} type - Identifier describing the state transition to
 * perform.
 * @property {PayloadType} payload - Optional data associated with the action.
 */
type ActionType = {
  type: string,
  payload: PayloadType
}
/**
 * Defines the value exposed by {@link AppContext}.
 *
 * Provides access to the application's global UI state, state-management
 * actions, and the underlying dispatch function.
 *
 * @property {AppType} state - Current global application state.
 * @property {() => void} setSearchActive - Activates the application's
 * search interface.
 * @property {() => void} setSearchInactive - Deactivates the application's
 * search interface.
 * @property {(message: string, type: string) => void} setModalActive -
 * Activates a modal with the supplied message and type.
 * @property {() => void} setModalInactive - Deactivates the current modal.
 * @property {() => void} setMenuActive - Activates the application's menu.
 * @property {() => void} setMenuInactive - Deactivates the application's
 * menu.
 * @property {(message: string, type: string) => void} setAlertActive -
 * Activates an alert with the supplied message and type.
 * @property {() => void} setAlertInactive - Deactivates the current alert.
 * @property {React.ActionDispatch<[ActionType]>} dispatch - Dispatch function
 * used to send actions to the application's state reducer.
 */
type ContextType = {
  state: AppType
  setSearchActive: () => void
  setSearchInactive: () => void
  setModalActive: (message:string, type: string) => void
  setModalInactive: () => void
  setMenuActive: () => void
  setMenuInactive: () => void
  setAlertActive: (message:string, type: string) => void
  setAlertInactive: () => void
  dispatch: React.ActionDispatch<[action: ActionType]>
}
/**
 * React context providing access to global application state and
 * state-management actions.
 *
 * The context is initialized with `null` and is expected to be provided
 * by the application's context provider before being consumed by child
 * components.
 *
 * Consumers should verify that the context is available before attempting
 * to access its state or actions.
 *
 * @type {React.Context<ContextType | null>}
 */
export const AppContext = createContext<ContextType | null>(null)
