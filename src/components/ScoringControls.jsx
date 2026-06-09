import { useState } from 'react'
import { useMatch } from '../context/MatchContext'

export default function ScoringControls() {
  const { state, dispatch } = useMatch()
  const [showBowlerSelect, setShowBowlerSelect] = useState(false)
  const { teams, battingTeamIndex, bowlingTeamIndex, matchSetup } = state

  if (!teams[battingTeamIndex]) return null

  const battingTeam = teams[battingTeamIndex]
  const bowlingTeam = teams[bowlingTeamIndex]
  const allOut = battingTeam.totalWickets >= matchSetup.playersPerTeam - 1

  const scoreBall = (runs, extras = {}) => {
    if (allOut || battingTeam.totalOvers >= matchSetup.totalOvers) return
    dispatch({
      type: 'SCORE_BALL',
      payload: { runs, isWide: false, isNoBall: false, isWicket: false, ...extras },
    })
  }

  const handleWicket = () => {
    if (allOut) return
    scoreBall(0, { isWicket: true, dismissal: 'bowled' })
  }

  const handleUndo = () => {
    dispatch({ type: 'UNDO_BALL' })
  }

  const handleBowlerChange = (bowlerIdx) => {
    dispatch({ type: 'CHANGE_BOWLER', payload: bowlerIdx })
    setShowBowlerSelect(false)
  }

  const isDisabled = state.matchStatus !== 'live' || allOut ||
    battingTeam.totalOvers >= matchSetup.totalOvers

  return (
    <div className="space-y-4">
      {/* Run Buttons */}
      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
        <h3 className="text-sm font-semibold text-slate-400 mb-3">Score Runs</h3>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
          {[0, 1, 2, 3, 4, 6].map(run => (
            <button
              key={run}
              onClick={() => scoreBall(run)}
              disabled={isDisabled}
              className={`py-3 sm:py-4 rounded-xl font-bold text-lg transition-all btn-press disabled:opacity-50 disabled:cursor-not-allowed ${
                run === 4
                  ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                  : run === 6
                  ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-500/25'
                  : run === 0
                  ? 'bg-gray-600 hover:bg-gray-500 text-white'
                  : 'bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-500/25'
              }`}
            >
              {run}
            </button>
          ))}
          {/* 5 runs (overthrow/all run) */}
          <button
            onClick={() => scoreBall(5)}
            disabled={isDisabled}
            className="py-3 sm:py-4 rounded-xl font-bold text-lg bg-teal-600 hover:bg-teal-500 text-white transition-all btn-press disabled:opacity-50 hidden sm:block"
          >
            5
          </button>
        </div>
      </div>

      {/* Extras & Wicket */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          onClick={() => scoreBall(0, { isWide: true })}
          disabled={isDisabled}
          className="py-3 rounded-xl font-semibold bg-yellow-600 hover:bg-yellow-500 text-white transition-all btn-press disabled:opacity-50"
        >
          Wide
        </button>
        <button
          onClick={() => scoreBall(0, { isNoBall: true })}
          disabled={isDisabled}
          className="py-3 rounded-xl font-semibold bg-orange-600 hover:bg-orange-500 text-white transition-all btn-press disabled:opacity-50"
        >
          No Ball
        </button>
        <button
          onClick={handleWicket}
          disabled={isDisabled}
          className="py-3 rounded-xl font-bold bg-red-600 hover:bg-red-500 text-white transition-all btn-press shadow-lg shadow-red-500/25 disabled:opacity-50"
        >
          🔴 Wicket
        </button>
        <button
          onClick={handleUndo}
          disabled={state.ballHistory.length === 0}
          className="py-3 rounded-xl font-semibold bg-slate-600 hover:bg-slate-500 text-white transition-all btn-press disabled:opacity-50"
        >
          ↩️ Undo
        </button>
      </div>

      {/* Bowler Selection */}
      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400">Current Bowler: </span>
            <span className="text-sm font-bold text-white">
              {bowlingTeam.bowlers[battingTeam.currentBowler]?.name || 'Select Bowler'}
            </span>
          </div>
          <button
            onClick={() => setShowBowlerSelect(!showBowlerSelect)}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs rounded-lg transition-all"
          >
            Change Bowler
          </button>
        </div>

        {showBowlerSelect && (
          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-40 overflow-y-auto">
            {bowlingTeam.bowlers.map((bowler, idx) => (
              <button
                key={idx}
                onClick={() => handleBowlerChange(idx)}
                className={`px-3 py-2 text-xs rounded-lg transition-all ${
                  idx === battingTeam.currentBowler
                    ? 'bg-indigo-500 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {bowler.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Innings/Match Control */}
      {state.matchStatus === 'innings_break' && (
        <button
          onClick={() => dispatch({ type: 'SWITCH_INNINGS' })}
          className="w-full py-4 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold text-lg rounded-xl transition-all btn-press shadow-lg"
        >
          🔄 Start 2nd Innings (Target: {state.target})
        </button>
      )}

      {state.matchStatus === 'completed' && (
        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6 text-center border border-green-500/30">
          <p className="text-2xl font-bold text-green-400 mb-2">🏆 Match Completed!</p>
          <p className="text-white text-lg">{state.matchResult}</p>
        </div>
      )}
    </div>
  )
}
