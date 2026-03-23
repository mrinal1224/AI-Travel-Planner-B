import { useParams } from 'react-router-dom'
import PageContainer from '../components/common/PageContainer'
import PageHeader from '../components/common/PageHeader'

function SharedTripPage() {
  const { shareId } = useParams()

  return (
    <PageContainer>
      <PageHeader
        title="Shared Trip"
        description={`Public share placeholder for shareId: ${shareId}. Read-only trip rendering will be added later.`}
      />
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-600">
        Shared trip placeholder
      </div>
    </PageContainer>
  )
}

export default SharedTripPage
