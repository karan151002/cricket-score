import { Link, useLocation } from 'react-router-dom'
import { useMatch } from '../context/MatchContext'

export default function Navbar() {
  const { state, dispatch } = useMatch()
  const location = useLocation()

  const navLinks = [
    { path: '/', label: 'Home', icon: '🏏' },
    { path: '/live', label: 'Live Match', icon: '📊' },
    { path: '/summary', label: 'Summary', icon: '📋' },
  ]

  return (
    <nav className="sticky-header bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🏏</span>
            <span className="text-xl font-bold text-white tracking-tight">
              Cri<span className="text-blue-300">Cal</span>
            </span>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-1 sm:gap-2">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.path
                    ? 'bg-white/20 text-white shadow-inner'
                    : 'text-blue-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <span className="hidden sm:inline">{link.icon} </span>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all"
            title="Toggle theme"
          >
            {state.theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  )
}
