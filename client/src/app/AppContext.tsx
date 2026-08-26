import React, { createContext } from 'react'

type PayloadType = {
  message: string,
  type: string
} | null

type AppType = {
  search: boolean
  modal: boolean
  menu: boolean
  alert: PayloadType
}

type ActionType = {
  type: string,
  payload: PayloadType
}

type ContextType = {
  state: AppType
  setSearchActive: () => void
  setSearchInactive: () => void
  setModalActive: () => void
  setModalInactive: () => void
  setMenuActive: () => void
  setMenuInactive: () => void
  setAlertActive: (message:string, type: string) => void
  setAlertInactive: () => void
  dispatch: React.ActionDispatch<[action: ActionType]>
}

export const AppContext = createContext<ContextType | null>(null)
