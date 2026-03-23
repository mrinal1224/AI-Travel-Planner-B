import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { PATHS } from '../../routes/paths'

const navItems = [
  { label: 'Dashboard', to: PATHS.dashboard },
  { label: 'Create Trip', to: PATHS.createTrip },
  { label: 'Profile', to: PATHS.profile },
]

function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const { user, logoutUser } = useAuth()

  const handleLogout = async () => {
    try {
      await logoutUser()
    } catch {
      // Silent fail to avoid blocking navigation layout.
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to={PATHS.dashboard} className="text-lg font-bold text-brand-900">
            AI Travel Planner
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 lg:hidden"
              onClick={() => setIsSidebarOpen((prev) => !prev)}
            >
              Menu
            </button>
          </div>
          <nav className="hidden items-center gap-4 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium ${isActive ? 'text-brand-600' : 'text-slate-600 hover:text-slate-900'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <span className="text-xs text-slate-500">{user?.email}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Logout
            </button>
          </nav>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-[240px_1fr]">
        <aside className={`border-r border-slate-200 bg-white ${isSidebarOpen ? 'block' : 'hidden'} lg:block`}>
          <nav className="space-y-1 p-4">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsSidebarOpen(false)}
                className={({ isActive }) =>
                  `block rounded-md px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-4 border-t border-slate-200 pt-4">
              <p className="mb-2 text-xs text-slate-500">{user?.email}</p>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Logout
              </button>
            </div>
          </nav>
        </aside>
        <main className="min-h-[calc(100vh-4rem)]">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
