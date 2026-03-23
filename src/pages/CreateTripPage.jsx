import PageContainer from '../components/common/PageContainer'
import PageHeader from '../components/common/PageHeader'

function CreateTripPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Create a New Trip"
        description="Trip creation form and validation will be added in upcoming features."
      />
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-600">
        Create trip form placeholder
      </div>
    </PageContainer>
  )
}

export default CreateTripPage
