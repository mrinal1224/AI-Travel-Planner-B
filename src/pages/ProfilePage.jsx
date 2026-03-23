import PageContainer from '../components/common/PageContainer'
import PageHeader from '../components/common/PageHeader'

function ProfilePage() {
  return (
    <PageContainer>
      <PageHeader
        title="Travel Profile"
        description="User profile and travel preferences UI will be implemented in Feature 4."
      />
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-600">
        Profile preferences placeholder
      </div>
    </PageContainer>
  )
}

export default ProfilePage
