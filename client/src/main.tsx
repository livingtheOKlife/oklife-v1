import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { createBrowserRouter, createRoutesFromElements, Navigate, Route, RouterProvider } from 'react-router-dom'
import store from './store.ts'
import { AppProvider } from './app/AppProvider.tsx'
import './index.css'
import App from './App.tsx'
import HomePage from './pages/HomePage.tsx'
import PageNotFoundPage from './pages/PageNotFoundPage.tsx'
import CreateAccountPage from './pages/CreateAccountPage.tsx'
import SignInPage from './pages/SignInPage.tsx'
import VerifyEmailPage from './pages/VerifyEmailPage.tsx'
import ForgotPasswordPage from './pages/ForgotPasswordPage.tsx'
import ResetPasswordPage from './pages/ResetPasswordPage.tsx'
import UpdatePasswordPage from './pages/UpdatePasswordPage.tsx'
import ProfilePage from './pages/ProfilePage.tsx'
import AccountSettingsPage from './pages/AccountSettingsPage.tsx'
import SearchResultsPage from './pages/SearchResultsPage.tsx'
import FeedPage from './pages/FeedPage.tsx'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      <Route index path='/' element={<HomePage />} />
      <Route path='/page-not-found' element={<PageNotFoundPage />} />
      <Route path='/*' element={<Navigate to='/page-not-found' replace />} />
      <Route path='/create-account' element={<CreateAccountPage />} />
      <Route path='/sign-in' element={<SignInPage />} />
      <Route path='/verify-email' element={<VerifyEmailPage />} />
      <Route path='/forgot-password' element={<ForgotPasswordPage />} />
      <Route path='/reset-password/:token' element={<ResetPasswordPage />} />
      <Route path='/update-password/' element={<UpdatePasswordPage />} />
      <Route path='/profile/:userId' element={<ProfilePage />} />
      <Route path='/account-settings/:userId' element={<AccountSettingsPage />} />
      <Route path='/search-results' element={<SearchResultsPage />} />
      <Route path='/feed' element={<FeedPage />} />
    </Route>
  )
)

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <AppProvider>
      <StrictMode>
        <RouterProvider router={router} />
      </StrictMode>
    </AppProvider>
  </Provider>
)
