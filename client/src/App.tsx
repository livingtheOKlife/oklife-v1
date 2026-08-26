import { useMemo } from 'react'
import { Outlet } from 'react-router-dom'
import { CssBaseline, ThemeProvider, useMediaQuery } from '@mui/material'
import { createTheme } from '@mui/material/styles'
import { darkModeTheme, lightModeTheme } from './theme'
import HeaderContainer from './components/layout/HeaderContainer'
import SearchContainer from './components/layout/SearchContainer'
import MenuContainer from './components/layout/MenuContainer'
import ModalContainer from './components/layout/ModalContainer'
import AlertContainer from './components/layout/AlertContainer'

function App() {
  const darkMode = useMediaQuery('(prefers-color-scheme: dark')
  const theme = useMemo(() => createTheme(darkMode ? darkModeTheme : lightModeTheme), [darkMode])
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div id="App">
        <h1>livingtheOKlife</h1>
        <HeaderContainer />
        <Outlet />
        <SearchContainer />
        <MenuContainer />
        <ModalContainer />
        <AlertContainer />
      </div>
    </ThemeProvider>
  )
}

export default App
