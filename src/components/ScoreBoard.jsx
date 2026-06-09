import { useMatch } from '../context/MatchContext'
import { calculateRunRate, calculateRequiredRunRate, formatOvers } from '../utils/scoreUtils'

export default function ScoreBoard() {
  const { state } = useMatch()
  const { teams, battingTeamIndex, bowlingTeamIndex, target, currentInnings, matchSetup } = state

  if (!teams[0] || !teams[1]) return null

  const battingTeam = teams[battingTeamIndex]
  const bowlingTeam = teams[bowlingTeamIndex]
  const balls = battingTeam.totalBalls % 6

  const crr = calculateRunRate(battingTeam.totalRuns, battingTeam.totalOvers, balls)
  const rrr = currentInnings === 1 && target
    ? calculateRequiredRunRate(target, battingTeam.totalRuns, matchSetup.totalOvers, battingTeam.totalOvers, balls)
    : null

  const striker = battingTeam.players[battingTeam.onStrike]
  const nonStriker = battingTeam.players[
    battingTeam.onStrike === battingTeam.currentBatsman1
      ? battingTeam.currentBatsman2
      : battingTeam.currentBatsman1
  ]

  return (
    <div className="score-glow rounded-2xl bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 p-4 sm:p-6 shadow-2xl border border-blue-700/30">
      {/* Match Info Bar */}
      <div className="flex items-center justify-between mb-3 text-xs text-blue-300">
        <span>{matchSetup.totalOvers} Overs Match</span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          LIVE
        </span>
        <span>Innings {currentInnings + 1}</span>
      </div>

      {/* Main Score */}
      <div className="text-center mb-4">
        <h2 className="text-lg sm:text-xl font-bold text-white mb-1">{battingTeam.name}</h2>
        <div className="flex items-baseline justify-center gap-2">
          <span className="text-4xl sm:text-5xl font-black text-white">
            {battingTeam.totalRuns}/{battingTeam.totalWickets}
          </span>
          <span className="text-lg text-blue-300">
            ({formatOvers(battingTeam.totalOvers, balls)} ov)
          </span>
        </div>

        {/* Target Info */}
        {currentInnings === 1 && target && (
          <div className="mt-2 text-sm">
            <span className="text-yellow-300 font-medium">
              Target: {target} • Need {target - battingTeam.totalRuns} from{' '}
              {((matchSetup.totalOvers - battingTeam.totalOvers) * 6 - balls)} balls
            </span>
          </div>
        )}
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        <StatCard label="CRR" value={crr} />
        {rrr && <StatCard label="RRR" value={rrr} highlight />}
        <StatCard label="Extras" value={battingTeam.extras.total} />
        <StatCard label="Last Wkt" value={
          battingTeam.fallOfWickets.length > 0
            ? `${battingTeam.fallOfWickets[battingTeam.fallOfWickets.length - 1].runs}`
            : '-'
        } />
      </div>

      {/* Current Batsmen */}
      <div className="bg-black/20 rounded-xl p-3 mb-3">
        <div className="grid grid-cols-4 text-xs text-blue-300 mb-2 font-medium">
          <span>Batsman</span>
          <span className="text-center">R</span>
          <span className="text-center">B</span>
          <span className="text-center">SR</span>
        </div>
        {striker && (
          <BatsmanRow player={striker} isOnStrike={true} />
        )}
        {nonStriker && (
          <BatsmanRow player={nonStriker} isOnStrike={false} />
        )}
      </div>

      {/* Current Bowler */}
      <div className="bg-black/20 rounded-xl p-3">
        <div className="grid grid-cols-5 text-xs text-blue-300 mb-2 font-medium">
          <span>Bowler</span>
          <span className="text-center">O</span>
          <span className="text-center">R</span>
          <span className="text-center">W</span>
          <span className="text-center">Eco</span>
        </div>
        {bowlingTeam.bowlers[battingTeam.currentBowler] && (
          <div className="grid grid-cols-5 text-sm text-white">
            <span className="font-medium truncate">
              {bowlingTeam.bowlers[battingTeam.currentBowler].name}
            </span>
            <span className="text-center">
              {formatOvers(
                bowlingTeam.bowlers[battingTeam.currentBowler].overs,
                bowlingTeam.bowlers[battingTeam.currentBowler].balls % 6
              )}
            </span>
            <span className="text-center">{bowlingTeam.bowlers[battingTeam.currentBowler].runs}</span>
            <span className="text-center font-bold text-green-400">
              {bowlingTeam.bowlers[battingTeam.currentBowler].wickets}
            </span>
            <span className="text-center">{bowlingTeam.bowlers[battingTeam.currentBowler].economy}</span>
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ label, value, highlight }) {
  return (
    <div className={`text-center p-2 rounded-lg ${highlight ? 'bg-red-500/20 border border-red-500/30' : 'bg-white/5'}`}>
      <div className="text-xs text-blue-300">{label}</div>
      <div className={`text-lg font-bold ${highlight ? 'text-red-400' : 'text-white'}`}>{value}</div>
    </div>
  )
}

function BatsmanRow({ player, isOnStrike }) {
  return (
    <div className="grid grid-cols-4 text-sm text-white py-1">
      <span className="font-medium truncate flex items-center gap-1">
        {isOnStrike && <span className="text-yellow-400 text-xs">●</span>}
        {player.name}
      </span>
      <span className="text-center font-bold">{player.runs}</span>
      <span className="text-center text-slate-300">{player.balls}</span>
      <span className="text-center text-slate-300">{player.strikeRate}</span>
    </div>
  )
}
