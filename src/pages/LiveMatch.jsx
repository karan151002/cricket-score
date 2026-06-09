import { useNavigate } from 'react-router-dom'
import { useMatch } from '../context/MatchContext'
import ScoreBoard from '../components/ScoreBoard'
import ScoringControls from '../components/ScoringControls'
import OverTracker from '../components/OverTracker'
import BattingTable from '../components/BattingTable'
import BowlingTable from '../components/BowlingTable'
import TeamCard from '../components/TeamCard'
import WagonWheel from '../components/WagonWheel'

export default function LiveMatch() {
  const { state } = useMatch()
  const navigate = useNavigate()

  // Redirect to home if no match is active
  if (state.matchStatus === 'setup' || !state.teams[0] || !state.teams[1]) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-slate-400 mb-4">No active match found</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all"
          >
            Setup New Match
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-8">
      <div className="max-w-7xl mx-auto px-4 py-4 space-y-4">
        {/* Score Board - Sticky on mobile */}
        <div className="lg:sticky lg:top-16 z-40">
          <ScoreBoard />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left Column - Scoring Controls */}
          <div className="lg:col-span-2 space-y-4">
            <ScoringControls />
            <OverTracker />
            <WagonWheel />
          </div>

          {/* Right Column - Teams & Stats */}
          <div className="space-y-4">
            {/* Team Cards */}
            <TeamCard team={state.teams[state.battingTeamIndex]} isbatting={true} />
            <TeamCard team={state.teams[state.bowlingTeamIndex]} isbatting={false} />

            {/* Batting Table */}
            <BattingTable teamIndex={state.battingTeamIndex} />

            {/* Bowling Table */}
            <BowlingTable teamIndex={state.bowlingTeamIndex} />

            {/* Ball History */}
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
              <h3 className="text-sm font-semibold text-slate-400 mb-2">Ball by Ball</h3>
              <div className="max-h-48 overflow-y-auto space-y-1">
                {[...state.ballHistory].reverse().slice(0, 30).map((ball, i) => (
                  <div key={i} className="flex items-center justify-between text-xs py-1 border-b border-slate-700/30">
                    <span className="text-slate-400">{ball.bowler} → {ball.batsman}</span>
                    <span className={`font-bold ${
                      ball.isWicket ? 'text-red-400' :
                      ball.runs >= 4 ? 'text-blue-400' :
                      'text-white'
                    }`}>
                      {ball.isWicket ? 'W' : ball.isWide ? `Wd+${ball.runs}` : ball.isNoBall ? `NB+${ball.runs}` : ball.runs}
                    </span>
                    <span className="text-slate-500">{ball.score}</span>
                  </div>
                ))}
                {state.ballHistory.length === 0 && (
                  <p className="text-slate-500 text-sm text-center py-4">No balls bowled yet</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
