import {
  GoogleAuthProvider,
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import { auth } from './config'

const googleProvider = new GoogleAuthProvider()

function ensureAuth() {
  if (!auth) {
    throw new Error('Firebase auth is not configured. Please set environment variables.')
  }
  return auth
}

export async function setupAuthPersistence() {
  const authInstance = ensureAuth()
  await setPersistence(authInstance, browserLocalPersistence)
}

export async function signupWithEmail(email, password) {
  const authInstance = ensureAuth()
  return createUserWithEmailAndPassword(authInstance, email, password)
}

export async function loginWithEmail(email, password) {
  const authInstance = ensureAuth()
  return signInWithEmailAndPassword(authInstance, email, password)
}

export async function loginWithGoogle() {
  const authInstance = ensureAuth()
  return signInWithPopup(authInstance, googleProvider)
}

export async function logoutUser() {
  const authInstance = ensureAuth()
  return signOut(authInstance)
}
