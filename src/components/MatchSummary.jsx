import { useRef } from 'react'
import { useMatch } from '../context/MatchContext'
import { getTopBatsman, getTopBowler, formatOvers } from '../utils/scoreUtils'
import { generateMatchPDF, generateTextPDF } from '../utils/pdfUtils'

export default function MatchSummary() {
  const { state } = useMatch()
  const summaryRef = useRef(null)
  const { teams, matchSetup, matchResult, target } = state

  if (!teams[0] || !teams[1]) return null

  const topBat0 = getTopBatsman(teams[0].players)
  const topBat1 = getTopBatsman(teams[1].players)
  const topBowl0 = getTopBowler(teams[1].bowlers.filter(b => b.balls > 0))
  const topBowl1 = getTopBowler(teams[0].bowlers.filter(b => b.balls > 0))

  const handlePDFDownload = async () => {
    if (summaryRef.current) {
      const success = await generateMatchPDF(summaryRef.current, {
        teamA: teams[0].name,
        teamB: teams[1].name,
        location: matchSetup.location,
        dateTime: matchSetup.dateTime,
        result: matchResult,
      })
      if (!success) {
        // Fallback to text PDF
        generateTextPDF(
          {
            teamA: teams[0].name,
            teamB: teams[1].name,
            location: matchSetup.location,
            dateTime: matchSetup.dateTime,
            totalOvers: matchSetup.totalOvers,
            result: matchResult,
          },
          teams
        )
      }
    }
  }

  return (
    <div className="space-y-4">
      {/* Download Button */}
      <div className="flex justify-end">
        <button
          onClick={handlePDFDownload}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-semibold rounded-xl transition-all btn-press shadow-lg shadow-green-500/25"
        >
          📄 Download Match Summary PDF
        </button>
      </div>

      {/* Summary Content */}
      <div ref={summaryRef} className="space-y-4 bg-slate-900 rounded-2xl p-6 border border-slate-700">
        {/* Header */}
        <div className="text-center pb-4 border-b border-slate-700">
          <h2 className="text-2xl font-black text-white">MATCH SUMMARY</h2>
          <p className="text-blue-400 mt-1">
            {teams[0].name} vs {teams[1].name}
          </p>
          {matchSetup.location && (
            <p className="text-slate-400 text-sm mt-1">📍 {matchSetup.location}</p>
          )}
          <p className="text-slate-500 text-xs mt-1">
            {new Date(matchSetup.dateTime).toLocaleString()} • {matchSetup.totalOvers} Overs
          </p>
        </div>

        {/* Result Banner */}
        {matchResult && (
          <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 border border-green-500/30 rounded-xl p-4 text-center">
            <p className="text-xl font-bold text-green-400">🏆 {matchResult}</p>
          </div>
        )}

        {/* Scorecards */}
        {teams.map((team, idx) => (
          <div key={idx} className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-white text-lg">{team.name}</h3>
              <span className="text-xl font-black text-white">
                {team.totalRuns}/{team.totalWickets}
                <span className="text-sm text-slate-400 ml-2">
                  ({formatOvers(team.totalOvers, team.totalBalls % 6)} ov)
                </span>
              </span>
            </div>

            {/* Batting Summary */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-700">
                    <th className="text-left py-1 px-2">Batsman</th>
                    <th className="text-center py-1 px-1">R</th>
                    <th className="text-center py-1 px-1">B</th>
                    <th className="text-center py-1 px-1">4s</th>
                    <th className="text-center py-1 px-1">6s</th>
                    <th className="text-center py-1 px-1">SR</th>
                  </tr>
                </thead>
                <tbody>
                  {team.players.filter(p => p.balls > 0 || p.isOut).map(p => (
                    <tr key={p.id} className="border-b border-slate-700/30">
                      <td className="py-1 px-2 text-white">
                        {p.name}
                        {p.isOut && <span className="text-red-400 text-xs ml-1">({p.dismissal})</span>}
                        {!p.isOut && p.balls > 0 && <span className="text-green-400 text-xs ml-1">*</span>}
                      </td>
                      <td className="text-center font-bold text-white py-1">{p.runs}</td>
                      <td className="text-center text-slate-300 py-1">{p.balls}</td>
                      <td className="text-center text-blue-400 py-1">{p.fours}</td>
                      <td className="text-center text-purple-400 py-1">{p.sixes}</td>
                      <td className="text-center text-slate-300 py-1">{p.strikeRate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-2 text-xs text-slate-400">
              Extras: {team.extras.total} (Wd: {team.extras.wides}, NB: {team.extras.noBalls})
            </div>

            {/* Fall of Wickets */}
            {team.fallOfWickets.length > 0 && (
              <div className="mt-3 pt-3 border-t border-slate-700/50">
                <h4 className="text-xs font-semibold text-slate-400 mb-1">Fall of Wickets</h4>
                <div className="flex flex-wrap gap-2">
                  {team.fallOfWickets.map((fow, i) => (
                    <span key={i} className="text-xs bg-red-500/10 text-red-300 px-2 py-0.5 rounded">
                      {fow.runs}/{fow.wicket} ({fow.overs} ov)
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Top Performers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Top Batsmen */}
          <div className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 rounded-xl p-4 border border-amber-700/30">
            <h3 className="text-sm font-bold text-amber-400 mb-2">⭐ Top Batsmen</h3>
            {[topBat0, topBat1].filter(Boolean).map((p, i) => (
              <div key={i} className="flex justify-between text-sm text-white py-1">
                <span>{p.name}</span>
                <span className="font-bold">{p.runs} ({p.balls})</span>
              </div>
            ))}
          </div>

          {/* Top Bowlers */}
          <div className="bg-gradient-to-br from-emerald-900/30 to-green-900/30 rounded-xl p-4 border border-emerald-700/30">
            <h3 className="text-sm font-bold text-emerald-400 mb-2">⭐ Top Bowlers</h3>
            {[topBowl0, topBowl1].filter(Boolean).map((b, i) => (
              <div key={i} className="flex justify-between text-sm text-white py-1">
                <span>{b.name}</span>
                <span className="font-bold">{b.wickets}/{b.runs} ({formatOvers(b.overs, b.balls % 6)})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Match Statistics */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
          <h3 className="text-sm font-bold text-slate-300 mb-3">📊 Match Statistics</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatItem label="Total Runs" value={teams[0].totalRuns + teams[1].totalRuns} />
            <StatItem label="Total Wickets" value={teams[0].totalWickets + teams[1].totalWickets} />
            <StatItem label="Total Fours" value={
              teams.reduce((s, t) => s + t.players.reduce((ps, p) => ps + p.fours, 0), 0)
            } />
            <StatItem label="Total Sixes" value={
              teams.reduce((s, t) => s + t.players.reduce((ps, p) => ps + p.sixes, 0), 0)
            } />
            <StatItem label="Total Extras" value={teams[0].extras.total + teams[1].extras.total} />
            <StatItem label="Overs Bowled" value={
              `${formatOvers(teams[0].totalOvers, teams[0].totalBalls % 6)} + ${formatOvers(teams[1].totalOvers, teams[1].totalBalls % 6)}`
            } />
            {target && <StatItem label="Target" value={target} />}
            <StatItem label="Match Type" value={`${matchSetup.totalOvers} Ov`} />
          </div>
        </div>

        {/* Partnerships */}
        {teams.map((team, idx) => (
          team.partnerships.length > 1 && (
            <div key={idx} className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
              <h3 className="text-sm font-bold text-slate-300 mb-2">🤝 {team.name} - Partnerships</h3>
              <div className="space-y-1">
                {team.partnerships.map((p, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <span className="text-slate-400 w-8">#{i + 1}</span>
                    <div className="flex-1 bg-slate-700/50 rounded-full h-4 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                        style={{ width: `${Math.min((p.runs / Math.max(team.totalRuns, 1)) * 100, 100)}%` }}
                      />
                    </div>
                    <span className="text-white font-medium w-16 text-right">{p.runs} ({p.balls}b)</span>
                  </div>
                ))}
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  )
}

function StatItem({ label, value }) {
  return (
    <div className="text-center">
      <div className="text-xs text-slate-400">{label}</div>
      <div className="text-sm font-bold text-white">{value}</div>
    </div>
  )
}
