import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AuthLayout from '../components/layout/AuthLayout'
import MainLayout from '../components/layout/MainLayout'
import SharedTripLayout from '../components/layout/SharedTripLayout'
import AuthProvider from '../context/AuthContext'
import CreateTripPage from '../pages/CreateTripPage'
import DashboardPage from '../pages/DashboardPage'
import LoginPage from '../pages/LoginPage'
import NotFoundPage from '../pages/NotFoundPage'
import ProfilePage from '../pages/ProfilePage'
import SharedTripPage from '../pages/SharedTripPage'
import SignupPage from '../pages/SignupPage'
import TripDetailsPage from '../pages/TripDetailsPage'
import ProtectedRoute from './ProtectedRoute'
import PublicOnlyRoute from './PublicOnlyRoute'
import { PATHS } from './paths'

function AppRoutes() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route path={PATHS.dashboard} element={<DashboardPage />} />
            <Route path={PATHS.createTrip} element={<CreateTripPage />} />
            <Route path={PATHS.tripDetails} element={<TripDetailsPage />} />
            <Route path={PATHS.profile} element={<ProfilePage />} />
          </Route>

          <Route
            element={
              <PublicOnlyRoute>
                <AuthLayout />
              </PublicOnlyRoute>
            }
          >
            <Route path={PATHS.login} element={<LoginPage />} />
            <Route path={PATHS.signup} element={<SignupPage />} />
          </Route>

          <Route element={<SharedTripLayout />}>
            <Route path={PATHS.sharedTrip} element={<SharedTripPage />} />
          </Route>

          <Route path="/" element={<Navigate to={PATHS.dashboard} replace />} />
          <Route path="/home" element={<Navigate to={PATHS.dashboard} replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default AppRoutes
