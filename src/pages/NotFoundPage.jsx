import { Link } from 'react-router-dom'
import PageContainer from '../components/common/PageContainer'
import PageHeader from '../components/common/PageHeader'
import { PATHS } from '../routes/paths'

function NotFoundPage() {
  return (
    <PageContainer>
      <PageHeader title="Page not found" description="The route you requested does not exist." />
      <Link to={PATHS.dashboard} className="text-sm font-medium text-brand-600 hover:text-brand-700">
        Go back to dashboard
      </Link>
    </PageContainer>
  )
}

export default NotFoundPage
