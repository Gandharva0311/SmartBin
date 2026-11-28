import { Link, Outlet } from 'react-router-dom'
import { Leaf } from 'lucide-react'

export default function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gradient-to-r from-forest-800 to-emerald-600 text-white">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-semibold text-lg">
            <Leaf className="h-5 w-5" aria-hidden="true" /> SmartBin
          </Link>
          <span className="text-xs rounded-full bg-white/15 px-3 py-1">Demo data is simulated</span>
        </div>
      </header>
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
