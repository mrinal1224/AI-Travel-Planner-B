import { Link, Outlet } from 'react-router-dom'
import { PATHS } from '../../routes/paths'

function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-cyan-50 to-white">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-4xl items-center px-4 sm:px-6">
          <Link to={PATHS.dashboard} className="text-lg font-bold text-brand-900">
            AI Travel Planner
          </Link>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-4xl flex-1 items-center px-4 py-10 sm:px-6">
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AuthLayout
