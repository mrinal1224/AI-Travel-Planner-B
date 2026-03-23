const ERROR_MESSAGES = {
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/missing-password': 'Please enter your password.',
  'auth/weak-password': 'Password must be at least 6 characters.',
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/invalid-credential': 'Invalid email or password.',
  'auth/user-not-found': 'No account found with this email.',
  'auth/wrong-password': 'Invalid email or password.',
  'auth/popup-closed-by-user': 'Google sign-in was cancelled.',
  'auth/popup-blocked': 'Google sign-in popup was blocked. Please allow popups and try again.',
  default: 'Something went wrong. Please try again.',
}

export function getAuthErrorMessage(error) {
  if (!error || typeof error !== 'object') return ERROR_MESSAGES.default
  return ERROR_MESSAGES[error.code] || ERROR_MESSAGES.default
}
