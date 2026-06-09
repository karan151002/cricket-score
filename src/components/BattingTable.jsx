import { useMatch } from '../context/MatchContext'

export default function BattingTable({ teamIndex }) {
  const { state } = useMatch()
  const team = state.teams[teamIndex]

  if (!team) return null

  const activeBatsmen = team.players.filter(p => p.balls > 0 || p.isOut ||
    p.id === team.currentBatsman1 || p.id === team.currentBatsman2)

  return (
    <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600/20 to-indigo-600/20 px-4 py-3 border-b border-slate-700/50">
        <h3 className="font-bold text-white text-sm">{team.name} - Batting</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-slate-400 border-b border-slate-700/50">
              <th className="text-left px-4 py-2">Batsman</th>
              <th className="text-center px-2 py-2">R</th>
              <th className="text-center px-2 py-2">B</th>
              <th className="text-center px-2 py-2">4s</th>
              <th className="text-center px-2 py-2">6s</th>
              <th className="text-center px-2 py-2">SR</th>
            </tr>
          </thead>
          <tbody>
            {activeBatsmen.map(player => (
              <tr
                key={player.id}
                className={`border-b border-slate-700/30 ${
                  player.isOut ? 'opacity-60' : ''
                } ${
                  (player.id === team.onStrike && !player.isOut) ? 'bg-blue-500/10' : ''
                }`}
              >
                <td className="px-4 py-2">
                  <div className="flex items-center gap-2">
                    {player.id === team.onStrike && !player.isOut && (
                      <span className="text-yellow-400 text-xs">●</span>
                    )}
                    <span className="text-white font-medium truncate max-w-[120px]">
                      {player.name}
                    </span>
                    {player.isOut && (
                      <span className="text-red-400 text-xs">({player.dismissal})</span>
                    )}
                  </div>
                </td>
                <td className="text-center text-white font-bold px-2">{player.runs}</td>
                <td className="text-center text-slate-300 px-2">{player.balls}</td>
                <td className="text-center text-blue-400 px-2">{player.fours}</td>
                <td className="text-center text-purple-400 px-2">{player.sixes}</td>
                <td className="text-center text-slate-300 px-2">{player.strikeRate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Extras & Total */}
      <div className="px-4 py-2 border-t border-slate-700/50 flex justify-between text-xs text-slate-400">
        <span>Extras: {team.extras.total} (Wd: {team.extras.wides}, NB: {team.extras.noBalls})</span>
        <span className="font-bold text-white">
          Total: {team.totalRuns}/{team.totalWickets}
        </span>
      </div>
    </div>
  )
}
