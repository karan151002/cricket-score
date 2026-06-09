import { useNavigate } from 'react-router-dom'
import { useMatch } from '../context/MatchContext'
import MatchSummary from '../components/MatchSummary'

export default function Summary() {
  const { state } = useMatch()
  const navigate = useNavigate()

  if (!state.teams[0] || !state.teams[1]) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-slate-400 mb-4">No match data available</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all"
          >
            Start New Match
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-8">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <MatchSummary />
      </div>
    </div>
  )
}
