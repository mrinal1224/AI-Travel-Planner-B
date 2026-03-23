import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AuthLayout from '../components/layout/AuthLayout'
import MainLayout from '../components/layout/MainLayout'
import SharedTripLayout from '../components/layout/SharedTripLayout'
import CreateTripPage from '../pages/CreateTripPage'
import DashboardPage from '../pages/DashboardPage'
import LoginPage from '../pages/LoginPage'
import NotFoundPage from '../pages/NotFoundPage'
import ProfilePage from '../pages/ProfilePage'
import SharedTripPage from '../pages/SharedTripPage'
import SignupPage from '../pages/SignupPage'
import TripDetailsPage from '../pages/TripDetailsPage'
import { PATHS } from './paths'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={PATHS.dashboard} element={<DashboardPage />} />
          <Route path={PATHS.createTrip} element={<CreateTripPage />} />
          <Route path={PATHS.tripDetails} element={<TripDetailsPage />} />
          <Route path={PATHS.profile} element={<ProfilePage />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path={PATHS.login} element={<LoginPage />} />
          <Route path={PATHS.signup} element={<SignupPage />} />
        </Route>

        <Route element={<SharedTripLayout />}>
          <Route path={PATHS.sharedTrip} element={<SharedTripPage />} />
        </Route>

        <Route path="/home" element={<Navigate to={PATHS.dashboard} replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
