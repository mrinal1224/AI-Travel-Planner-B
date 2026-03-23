import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import AuthLoadingScreen from './AuthLoadingScreen'
import { PATHS } from './paths'

function PublicOnlyRoute({ children }) {
  const { isAuthenticated, isInitializing } = useAuth()

  if (isInitializing) {
    return <AuthLoadingScreen />
  }

  if (isAuthenticated) {
    return <Navigate to={PATHS.dashboard} replace />
  }

  return children
}

export default PublicOnlyRoute
