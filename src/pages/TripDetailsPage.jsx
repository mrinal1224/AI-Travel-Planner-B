import { useParams } from 'react-router-dom'
import PageContainer from '../components/common/PageContainer'
import PageHeader from '../components/common/PageHeader'

function TripDetailsPage() {
  const { tripId } = useParams()

  return (
    <PageContainer>
      <PageHeader
        title="Trip Details"
        description={`Placeholder detail view for trip: ${tripId}. Itinerary and day/activity sections come next.`}
      />
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-600">
        Trip details placeholder
      </div>
    </PageContainer>
  )
}

export default TripDetailsPage
