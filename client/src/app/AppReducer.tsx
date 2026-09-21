/**
 * Represents optional content associated with a modal or alert.
 *
 * A `null` value indicates that the corresponding modal or alert is
 * inactive.
 */
type PayloadType = {
  message: string,
  type: string
} | null
/**
 * Represents the global UI state managed by {@link AppReducer}.
 *
 * @property {boolean} search - Whether the search interface is active.
 * @property {PayloadType} modal - Current modal content, or `null` when
 * the modal is inactive.
 * @property {boolean} menu - Whether the application menu is active.
 * @property {PayloadType} alert - Current alert content, or `null` when
 * the alert is inactive.
 */
type StateType = {
  search: boolean,
  modal: PayloadType,
  menu: boolean,
  alert: PayloadType
}
/**
 * Represents an action that can be processed by {@link AppReducer}.
 *
 * @property {string} type - Identifier describing the state transition.
 * @property {PayloadType} payload - Optional data associated with the action.
 * Actions that only toggle a boolean state use `null` as their payload.
 */
type ActionType = {
  type: string,
  payload: PayloadType
}
/**
 * Reducer responsible for managing the application's global UI state.
 *
 * Handles state transitions for the search interface, modal, application
 * menu, and alert. Each action returns a new state object while preserving
 * all unrelated state properties.
 *
 * Supported action types include:
 *
 * - `SET_SEARCH_ACTIVE` - Activates the search interface.
 * - `SET_SEARCH_INACTIVE` - Deactivates the search interface.
 * - `SET_MODAL_ACTIVE` - Activates a modal with the supplied payload.
 * - `SET_MODAL_INACTIVE` - Deactivates the current modal.
 * - `SET_MENU_ACTIVE` - Activates the application menu.
 * - `SET_MENU_INACTIVE` - Deactivates the application menu.
 * - `SET_ALERT_ACTIVE` - Activates an alert with the supplied payload.
 * - `SET_ALERT_INACTIVE` - Deactivates the current alert.
 *
 * Unknown action types leave the current state unchanged.
 *
 * @param {StateType} state - Current application state.
 * @param {ActionType} action - Action describing the state transition
 * to perform.
 *
 * @returns {StateType} The next application state.
 *
 * @example
 * const nextState = AppReducer(state, {
 *   type: 'SET_SEARCH_ACTIVE',
 *   payload: null,
 * })
 *
 * @example
 * const nextState = AppReducer(state, {
 *   type: 'SET_ALERT_ACTIVE',
 *   payload: {
 *     message: 'Changes saved successfully.',
 *     type: 'success',
 *   },
 * })
 */
const AppReducer = (state: StateType, action: ActionType) => {
  switch (action.type) {
    case 'SET_SEARCH_ACTIVE':
      return {
        ...state,
        search: true,
      }
    case 'SET_SEARCH_INACTIVE':
      return {
        ...state,
        search: false,
      }
    case 'SET_MODAL_ACTIVE':
      return {
        ...state,
        modal: action.payload,
      }
    case 'SET_MODAL_INACTIVE':
      return {
        ...state,
        modal: null,
      }
    case 'SET_MENU_ACTIVE':
      return {
        ...state,
        menu: true,
      }
    case 'SET_MENU_INACTIVE':
      return {
        ...state,
        menu: false,
      }
    case 'SET_ALERT_ACTIVE':
      return {
        ...state,
        alert: action.payload,
      }
    case 'SET_ALERT_INACTIVE':
      return {
        ...state,
        alert: null,
      }
    default:
      return state
  }
}

export default AppReducer