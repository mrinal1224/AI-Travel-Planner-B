import { useEffect, useMemo, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth, loginWithEmail, loginWithGoogle, logoutUser, setupAuthPersistence, signupWithEmail } from '../services/firebase'
import { AuthContext } from './authContextValue'

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isInitializing, setIsInitializing] = useState(Boolean(auth))

  useEffect(() => {
    if (!auth) {
      return undefined
    }

    setupAuthPersistence().catch(() => {
      // Keep app usable even if persistence setup fails in edge cases.
    })

    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser)
      setIsInitializing(false)
    })

    return unsubscribe
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isInitializing,
      isAuthConfigured: Boolean(auth),
      loginWithEmail,
      signupWithEmail,
      loginWithGoogle,
      logoutUser,
    }),
    [user, isInitializing],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider
