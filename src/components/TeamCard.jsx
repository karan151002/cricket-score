export default function TeamCard({ team, isbatting }) {
  if (!team) return null

  return (
    <div className={`rounded-xl p-4 border transition-all ${
      isbatting
        ? 'bg-gradient-to-br from-blue-900/50 to-indigo-900/50 border-blue-500/30 shadow-lg shadow-blue-500/10'
        : 'bg-slate-800/50 border-slate-700/50'
    }`}>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-white text-lg">{team.name}</h3>
        {isbatting && (
          <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">
            Batting
          </span>
        )}
      </div>

      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-black text-white">
          {team.totalRuns}/{team.totalWickets}
        </span>
        <span className="text-sm text-slate-400">
          ({team.totalOvers}.{team.totalBalls % 6} ov)
        </span>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-2 mt-3">
        <div className="text-center">
          <div className="text-xs text-slate-400">Extras</div>
          <div className="text-sm font-bold text-white">{team.extras.total}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-slate-400">Boundaries</div>
          <div className="text-sm font-bold text-white">
            {team.players.reduce((s, p) => s + p.fours + p.sixes, 0)}
          </div>
        </div>
        <div className="text-center">
          <div className="text-xs text-slate-400">Partnerships</div>
          <div className="text-sm font-bold text-white">{team.partnerships.length}</div>
        </div>
      </div>
    </div>
  )
}
