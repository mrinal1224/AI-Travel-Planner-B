import { Link } from 'react-router-dom'
import PageContainer from '../components/common/PageContainer'
import PageHeader from '../components/common/PageHeader'
import { PATHS } from '../routes/paths'

function DashboardPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Trip Dashboard"
        description="Your saved and upcoming trips will appear here after trip CRUD is added."
        action={
          <Link
            to={PATHS.createTrip}
            className="inline-flex rounded-md bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-500"
          >
            Create Trip
          </Link>
        }
      />
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-600">
        Empty state placeholder for trip list
      </div>
    </PageContainer>
  )
}

export default DashboardPage
