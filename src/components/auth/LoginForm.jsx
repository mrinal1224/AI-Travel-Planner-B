import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { PATHS } from '../../routes/paths'
import { getAuthErrorMessage } from '../../utils/authErrors'
import AuthAlert from './AuthAlert'
import AuthField from './AuthField'

function validateLogin(values) {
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

  return errors
}

function LoginForm() {
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { loginWithEmail, loginWithGoogle, isAuthConfigured } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || PATHS.dashboard

  const onChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setSubmitError('')
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validateLogin(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    setSubmitError('')

    try {
      await loginWithEmail(values.email.trim(), values.password)
      navigate(from, { replace: true })
    } catch (error) {
      setSubmitError(getAuthErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  const onGoogleLogin = async () => {
    setIsSubmitting(true)
    setSubmitError('')

    try {
      await loginWithGoogle()
      navigate(from, { replace: true })
    } catch (error) {
      setSubmitError(getAuthErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isAuthConfigured) {
    return (
      <AuthAlert message="Firebase Auth is not configured. Add Firebase values in .env to enable login." />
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
        placeholder="Enter your password"
        error={errors.password}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? 'Signing in...' : 'Sign in'}
      </button>

      <button
        type="button"
        onClick={onGoogleLogin}
        disabled={isSubmitting}
        className="w-full rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-70"
      >
        Continue with Google
      </button>

      <p className="text-center text-sm text-slate-600">
        New here?{' '}
        <Link to={PATHS.signup} className="font-medium text-brand-600 hover:text-brand-700">
          Create an account
        </Link>
      </p>
    </form>
  )
}

export default LoginForm
