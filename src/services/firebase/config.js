import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

let firebaseApp = null
let auth = null
let db = null

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const hasRequiredConfig =
  Boolean(firebaseConfig.apiKey) && Boolean(firebaseConfig.projectId) && Boolean(firebaseConfig.appId)

export function initializeFirebase() {
  if (firebaseApp) return { firebaseApp, auth, db }

  if (!hasRequiredConfig) {
    if (import.meta.env.DEV) {
      console.info(
        '[firebase] Missing VITE_FIREBASE_API_KEY, VITE_FIREBASE_PROJECT_ID, or VITE_FIREBASE_APP_ID. Firebase init skipped.',
      )
    }
    return { firebaseApp: null, auth: null, db: null }
  }

  firebaseApp = initializeApp(firebaseConfig)
  auth = getAuth(firebaseApp)
  db = getFirestore(firebaseApp)

  return { firebaseApp, auth, db }
}

export { auth, db, firebaseApp }
