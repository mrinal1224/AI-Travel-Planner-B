import PageHeader from '../components/common/PageHeader'
import SignupForm from '../components/auth/SignupForm'

function SignupPage() {
  return (
    <div>
      <PageHeader
        title="Create your account"
        description="Start planning trips with secure Firebase authentication."
      />
      <SignupForm />
    </div>
  )
}

export default SignupPage
