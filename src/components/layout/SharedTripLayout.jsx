import { Link, Outlet } from 'react-router-dom'
import { PATHS } from '../../routes/paths'

function SharedTripLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <h1 className="text-base font-semibold text-slate-900">Shared Trip View</h1>
          <Link to={PATHS.dashboard} className="text-sm font-medium text-brand-600 hover:text-brand-700">
            Open App
          </Link>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default SharedTripLayout
