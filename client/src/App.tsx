import { useMemo } from 'react'
import { CssBaseline, ThemeProvider, useMediaQuery } from '@mui/material'
import { createTheme } from '@mui/material/styles'
import { darkModeTheme, lightModeTheme } from './theme'

function App() {
  const darkMode = useMediaQuery('(prefers-color-scheme: dark')
  const theme = useMemo(() => createTheme(darkMode ? darkModeTheme : lightModeTheme), [darkMode])
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div id="App">
        <h1>livingtheOKlife</h1>
      </div>
    </ThemeProvider>
  )
}

export default App
