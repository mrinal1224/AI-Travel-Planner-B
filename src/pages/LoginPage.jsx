import PageHeader from '../components/common/PageHeader'
import LoginForm from '../components/auth/LoginForm'

function LoginPage() {
  return (
    <div>
      <PageHeader
        title="Welcome back"
        description="Sign in with your email/password or continue with Google."
      />
      <LoginForm />
    </div>
  )
}

export default LoginPage
