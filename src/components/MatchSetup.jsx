import { useState } from 'react'
import { useMatch } from '../context/MatchContext'
import { useNavigate } from 'react-router-dom'

export default function MatchSetup() {
  const { state, dispatch } = useMatch()
  const navigate = useNavigate()
  const [setup, setSetup] = useState(state.matchSetup)
  const [step, setStep] = useState(1)
  const [playerNames, setPlayerNames] = useState({ team0: [], team1: [] })

  const updateField = (field, value) => {
    setSetup(prev => ({ ...prev, [field]: value }))
  }

  const handleStartMatch = () => {
    dispatch({ type: 'SET_MATCH_SETUP', payload: setup })
    dispatch({ type: 'START_MATCH' })

    // Update player names if provided
    if (playerNames.team0.length > 0) {
      dispatch({ type: 'UPDATE_PLAYER_NAMES', payload: { teamIndex: 0, players: playerNames.team0 } })
    }
    if (playerNames.team1.length > 0) {
      dispatch({ type: 'UPDATE_PLAYER_NAMES', payload: { teamIndex: 1, players: playerNames.team1 } })
    }

    navigate('/live')
  }

  const initPlayerNames = () => {
    setPlayerNames({
      team0: Array(setup.playersPerTeam).fill(''),
      team1: Array(setup.playersPerTeam).fill(''),
    })
    setStep(3)
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      {/* Progress indicator */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {[1, 2, 3].map(s => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
              step >= s ? 'bg-blue-500 text-white scale-110' : 'bg-slate-700 text-slate-400'
            }`}>
              {s}
            </div>
            {s < 3 && <div className={`w-8 h-0.5 ${step > s ? 'bg-blue-500' : 'bg-slate-700'}`} />}
          </div>
        ))}
      </div>

      {/* Step 1: Basic Setup */}
      {step === 1 && (
        <div className="space-y-6 animate-fade-in">
          <h2 className="text-2xl font-bold text-center mb-6">
            ⚡ Match Setup
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Team A</label>
              <input
                type="text"
                value={setup.teamA}
                onChange={e => updateField('teamA', e.target.value)}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="Enter Team A name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Team B</label>
              <input
                type="text"
                value={setup.teamB}
                onChange={e => updateField('teamB', e.target.value)}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="Enter Team B name"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Total Overs</label>
              <select
                value={setup.totalOvers}
                onChange={e => updateField('totalOvers', parseInt(e.target.value))}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white focus:ring-2 focus:ring-blue-500 outline-none"
              >
                {[5, 10, 15, 20, 25, 30, 40, 50].map(o => (
                  <option key={o} value={o}>{o} Overs</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-1">Players per Team</label>
              <select
                value={setup.playersPerTeam}
                onChange={e => updateField('playersPerTeam', parseInt(e.target.value))}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white focus:ring-2 focus:ring-blue-500 outline-none"
              >
                {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(p => (
                  <option key={p} value={p}>{p} Players</option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={() => setStep(2)}
            disabled={!setup.teamA || !setup.teamB}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed btn-press"
          >
            Next → Toss & Details
          </button>
        </div>
      )}

      {/* Step 2: Toss & Details */}
      {step === 2 && (
        <div className="space-y-6 animate-fade-in">
          <h2 className="text-2xl font-bold text-center mb-6">
            🪙 Toss & Match Details
          </h2>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Toss Winner</label>
            <div className="grid grid-cols-2 gap-3">
              {[setup.teamA, setup.teamB].map(team => (
                <button
                  key={team}
                  onClick={() => updateField('tossWinner', team)}
                  className={`px-4 py-3 rounded-xl font-medium transition-all btn-press ${
                    setup.tossWinner === team
                      ? 'bg-blue-500 text-white ring-2 ring-blue-300'
                      : 'bg-slate-800 text-slate-300 border border-slate-600 hover:border-blue-500'
                  }`}
                >
                  {team}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Chose to</label>
            <div className="grid grid-cols-2 gap-3">
              {['bat', 'bowl'].map(decision => (
                <button
                  key={decision}
                  onClick={() => updateField('tossDecision', decision)}
                  className={`px-4 py-3 rounded-xl font-medium capitalize transition-all btn-press ${
                    setup.tossDecision === decision
                      ? 'bg-green-500 text-white ring-2 ring-green-300'
                      : 'bg-slate-800 text-slate-300 border border-slate-600 hover:border-green-500'
                  }`}
                >
                  {decision === 'bat' ? '🏏 Bat' : '⚾ Bowl'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Match Location</label>
            <input
              type="text"
              value={setup.location}
              onChange={e => updateField('location', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g., Wankhede Stadium, Mumbai"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Date & Time</label>
            <input
              type="datetime-local"
              value={setup.dateTime}
              onChange={e => updateField('dateTime', e.target.value)}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(1)}
              className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-xl transition-all btn-press"
            >
              ← Back
            </button>
            <button
              onClick={initPlayerNames}
              disabled={!setup.tossWinner}
              className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-xl transition-all disabled:opacity-50 btn-press"
            >
              Next → Players
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Player Names */}
      {step === 3 && (
        <div className="space-y-6 animate-fade-in">
          <h2 className="text-2xl font-bold text-center mb-6">
            👥 Player Names <span className="text-sm text-slate-400">(Optional)</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[0, 1].map(teamIdx => (
              <div key={teamIdx} className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h3 className="font-bold text-blue-400 mb-3">
                  {teamIdx === 0 ? setup.teamA : setup.teamB}
                </h3>
                <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                  {playerNames[`team${teamIdx}`].map((name, i) => (
                    <input
                      key={i}
                      type="text"
                      value={name}
                      onChange={e => {
                        const updated = [...playerNames[`team${teamIdx}`]]
                        updated[i] = e.target.value
                        setPlayerNames(prev => ({ ...prev, [`team${teamIdx}`]: updated }))
                      }}
                      className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      placeholder={`Player ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(2)}
              className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-xl transition-all btn-press"
            >
              ← Back
            </button>
            <button
              onClick={handleStartMatch}
              className="flex-1 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold text-lg rounded-xl transition-all btn-press shadow-lg shadow-green-500/25"
            >
              🏏 Start Match!
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
