import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { PATHS } from '../../routes/paths'
import { getAuthErrorMessage } from '../../utils/authErrors'
import AuthAlert from './AuthAlert'
import AuthField from './AuthField'

function validateSignup(values) {
  const errors = {}

  if (!values.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email.'
  }

  if (!values.password) {
    errors.password = 'Password is required.'
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.'
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  return errors
}

function SignupForm() {
  const [values, setValues] = useState({ email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { signupWithEmail, loginWithGoogle, isAuthConfigured } = useAuth()
  const navigate = useNavigate()

  const onChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setSubmitError('')
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validateSignup(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    setSubmitError('')

    try {
      await signupWithEmail(values.email.trim(), values.password)
      navigate(PATHS.dashboard, { replace: true })
    } catch (error) {
      setSubmitError(getAuthErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  const onGoogleSignup = async () => {
    setIsSubmitting(true)
    setSubmitError('')

    try {
      await loginWithGoogle()
      navigate(PATHS.dashboard, { replace: true })
    } catch (error) {
      setSubmitError(getAuthErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isAuthConfigured) {
    return (
      <AuthAlert message="Firebase Auth is not configured. Add Firebase values in .env to enable signup." />
    )
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <AuthAlert message={submitError} />
      <AuthField
        label="Email"
        type="email"
        name="email"
        value={values.email}
        onChange={onChange}
        placeholder="you@example.com"
        error={errors.email}
      />
      <AuthField
        label="Password"
        type="password"
        name="password"
        value={values.password}
        onChange={onChange}
        placeholder="At least 6 characters"
        error={errors.password}
      />
      <AuthField
        label="Confirm Password"
        type="password"
        name="confirmPassword"
        value={values.confirmPassword}
        onChange={onChange}
        placeholder="Re-enter password"
        error={errors.confirmPassword}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? 'Creating account...' : 'Create account'}
      </button>

      <button
        type="button"
        onClick={onGoogleSignup}
        disabled={isSubmitting}
        className="w-full rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-70"
      >
        Continue with Google
      </button>

      <p className="text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link to={PATHS.login} className="font-medium text-brand-600 hover:text-brand-700">
          Sign in
        </Link>
      </p>
    </form>
  )
}

export default SignupForm
