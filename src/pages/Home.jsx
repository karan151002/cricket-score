import { Link } from 'react-router-dom'
import { useMatch } from '../context/MatchContext'
import MatchSetup from '../components/MatchSetup'

export default function Home() {
  const { state, dispatch } = useMatch()

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the current match? All progress will be lost.')) {
      dispatch({ type: 'RESET_MATCH' })
    }
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-3">
            🏏 Cri<span className="text-blue-400">Cal</span>
          </h1>
          <p className="text-slate-400 text-lg">
            Professional Cricket Score Calculator
          </p>
        </div>

        {/* Active Match Banner */}
        {state.matchStatus !== 'setup' && (
          <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-2xl p-6 mb-8 border border-blue-500/30">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-sm text-blue-300">Active Match</p>
                <p className="text-xl font-bold text-white">
                  {state.teams[0]?.name} vs {state.teams[1]?.name}
                </p>
                <p className="text-sm text-slate-400 capitalize">
                  Status: {state.matchStatus.replace('_', ' ')}
                </p>
              </div>
              <div className="flex gap-2">
                <Link
                  to="/live"
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all btn-press"
                >
                  Continue Match →
                </Link>
                <button
                  onClick={handleReset}
                  className="px-4 py-2.5 bg-red-600/20 hover:bg-red-600/40 text-red-400 font-medium rounded-xl transition-all btn-press border border-red-500/30"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Match Setup or Quick Actions */}
        {state.matchStatus === 'setup' ? (
          <MatchSetup />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              to="/live"
              className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 hover:border-blue-500/50 transition-all group"
            >
              <div className="text-3xl mb-2">📊</div>
              <h3 className="font-bold text-white group-hover:text-blue-400 transition-colors">Live Scoring</h3>
              <p className="text-sm text-slate-400 mt-1">Continue tracking the match</p>
            </Link>

            <Link
              to="/summary"
              className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 hover:border-green-500/50 transition-all group"
            >
              <div className="text-3xl mb-2">📋</div>
              <h3 className="font-bold text-white group-hover:text-green-400 transition-colors">Match Summary</h3>
              <p className="text-sm text-slate-400 mt-1">View scorecard & download PDF</p>
            </Link>

            <button
              onClick={handleReset}
              className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 hover:border-red-500/50 transition-all group text-left"
            >
              <div className="text-3xl mb-2">🔄</div>
              <h3 className="font-bold text-white group-hover:text-red-400 transition-colors">New Match</h3>
              <p className="text-sm text-slate-400 mt-1">Start a fresh match</p>
            </button>
          </div>
        )}

        {/* Features Section */}
        {state.matchStatus === 'setup' && (
          <div className="mt-12">
            <h2 className="text-center text-xl font-bold text-slate-300 mb-6">Features</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: '📊', label: 'Live Scoring' },
                { icon: '📄', label: 'PDF Summary' },
                { icon: '👥', label: 'Player Stats' },
                { icon: '📈', label: 'Run Rate' },
                { icon: '🏏', label: 'Ball by Ball' },
                { icon: '🤝', label: 'Partnerships' },
                { icon: '💾', label: 'Auto Save' },
                { icon: '🌙', label: 'Dark Mode' },
              ].map(f => (
                <div key={f.label} className="bg-slate-800/30 rounded-lg p-3 text-center border border-slate-700/30">
                  <div className="text-2xl">{f.icon}</div>
                  <div className="text-xs text-slate-400 mt-1">{f.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
