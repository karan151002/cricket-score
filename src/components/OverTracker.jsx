import { useMatch } from '../context/MatchContext'
import { getBallColor } from '../utils/scoreUtils'

export default function OverTracker() {
  const { state } = useMatch()
  const { teams, battingTeamIndex } = state

  if (!teams[battingTeamIndex]) return null
  const battingTeam = teams[battingTeamIndex]

  return (
    <div className="bg-slate-800/50 dark:bg-slate-800/50 light:bg-white rounded-xl p-4 border border-slate-700/50">
      <h3 className="text-sm font-semibold text-slate-400 mb-3">This Over</h3>

      {/* Current over balls */}
      <div className="flex flex-wrap gap-2 mb-4 min-h-[40px]">
        {battingTeam.currentOver.length === 0 ? (
          <span className="text-slate-500 text-sm italic">New over starting...</span>
        ) : (
          battingTeam.currentOver.map((ball, i) => (
            <div
              key={i}
              className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${getBallColor(ball)} shadow-md transition-all hover:scale-110`}
            >
              {ball}
            </div>
          ))
        )}
      </div>

      {/* Previous Overs */}
      {battingTeam.overHistory.length > 0 && (
        <div className="border-t border-slate-700 pt-3">
          <h4 className="text-xs font-medium text-slate-500 mb-2">Previous Overs</h4>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {[...battingTeam.overHistory].reverse().slice(0, 5).map((over, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-xs text-slate-500 w-12">
                  Ov {battingTeam.overHistory.length - idx}
                </span>
                <div className="flex gap-1">
                  {over.map((ball, i) => (
                    <span
                      key={i}
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${getBallColor(ball)}`}
                    >
                      {ball}
                    </span>
                  ))}
                </div>
                <span className="text-xs text-slate-400 ml-auto">
                  {over.reduce((sum, b) => {
                    const n = parseInt(b)
                    return sum + (isNaN(n) ? (b === 'W' ? 0 : 1) : n)
                  }, 0)} runs
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
