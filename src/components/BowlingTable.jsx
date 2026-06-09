import { useMatch } from '../context/MatchContext'
import { formatOvers } from '../utils/scoreUtils'

export default function BowlingTable({ teamIndex }) {
  const { state } = useMatch()
  const team = state.teams[teamIndex]

  if (!team) return null

  const activeBowlers = team.bowlers.filter(b => b.balls > 0 || b.overs > 0)

  if (activeBowlers.length === 0) return null

  return (
    <div className="bg-slate-800/50 rounded-xl border border-slate-700/50 overflow-hidden">
      <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 px-4 py-3 border-b border-slate-700/50">
        <h3 className="font-bold text-white text-sm">{team.name} - Bowling</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-slate-400 border-b border-slate-700/50">
              <th className="text-left px-4 py-2">Bowler</th>
              <th className="text-center px-2 py-2">O</th>
              <th className="text-center px-2 py-2">M</th>
              <th className="text-center px-2 py-2">R</th>
              <th className="text-center px-2 py-2">W</th>
              <th className="text-center px-2 py-2">Eco</th>
            </tr>
          </thead>
          <tbody>
            {activeBowlers.map(bowler => (
              <tr key={bowler.id} className="border-b border-slate-700/30">
                <td className="px-4 py-2">
                  <span className="text-white font-medium truncate max-w-[120px] block">
                    {bowler.name}
                  </span>
                </td>
                <td className="text-center text-slate-300 px-2">
                  {formatOvers(bowler.overs, bowler.balls % 6)}
                </td>
                <td className="text-center text-slate-300 px-2">{bowler.maidens}</td>
                <td className="text-center text-white px-2">{bowler.runs}</td>
                <td className="text-center text-green-400 font-bold px-2">{bowler.wickets}</td>
                <td className="text-center text-slate-300 px-2">{bowler.economy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
