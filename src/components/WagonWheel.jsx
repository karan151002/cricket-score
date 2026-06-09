import { useMatch } from '../context/MatchContext'
import { generateRunRateData } from '../utils/scoreUtils'

export default function WagonWheel() {
  const { state } = useMatch()
  const { teams, battingTeamIndex } = state

  if (!teams[battingTeamIndex]) return null
  const team = teams[battingTeamIndex]

  // Run rate graph data
  const runRateData = generateRunRateData(team.overHistory, team.totalRuns)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Wagon Wheel Placeholder */}
      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
        <h3 className="text-sm font-semibold text-slate-400 mb-3">Wagon Wheel</h3>
        <div className="relative w-full aspect-square max-w-[200px] mx-auto">
          {/* Cricket ground placeholder */}
          <div className="absolute inset-0 rounded-full border-2 border-green-700/50 bg-green-900/20" />
          <div className="absolute inset-[15%] rounded-full border border-green-600/30" />
          <div className="absolute inset-[30%] rounded-full border border-green-600/20" />
          {/* Pitch */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-16 bg-amber-800/50 rounded" />
          {/* Shot lines placeholder */}
          {team.players[team.onStrike] && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs text-slate-500">Shot map</span>
            </div>
          )}
        </div>
      </div>

      {/* Run Rate Graph Placeholder */}
      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
        <h3 className="text-sm font-semibold text-slate-400 mb-3">Run Rate Graph</h3>
        {runRateData.length === 0 ? (
          <div className="h-40 flex items-center justify-center text-slate-500 text-sm">
            Data will appear after first over
          </div>
        ) : (
          <div className="h-40 flex items-end gap-1">
            {runRateData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t transition-all"
                  style={{ height: `${Math.max((d.runs / Math.max(...runRateData.map(x => x.runs), 1)) * 100, 5)}%` }}
                  title={`Over ${d.over}: ${d.runs} runs (RR: ${d.runRate})`}
                />
                <span className="text-[9px] text-slate-500">{d.over}</span>
              </div>
            ))}
          </div>
        )}
        {runRateData.length > 0 && (
          <div className="text-xs text-slate-500 text-center mt-2">
            Overs → (Run rate per over)
          </div>
        )}
      </div>
    </div>
  )
}
