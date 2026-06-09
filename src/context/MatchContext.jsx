import { createContext, useContext, useReducer, useEffect } from 'react'

const MatchContext = createContext()

// Initial state for a player
const createPlayer = (name, index) => ({
  id: index,
  name: name || `Player ${index + 1}`,
  runs: 0,
  balls: 0,
  fours: 0,
  sixes: 0,
  isOut: false,
  dismissal: '',
  strikeRate: 0,
})

// Initial state for a bowler
const createBowler = (name, index) => ({
  id: index,
  name: name || `Bowler ${index + 1}`,
  overs: 0,
  balls: 0,
  maidens: 0,
  runs: 0,
  wickets: 0,
  economy: 0,
})

const createTeam = (name, playerCount) => ({
  name: name || 'Team',
  players: Array.from({ length: playerCount }, (_, i) => createPlayer('', i)),
  bowlers: Array.from({ length: playerCount }, (_, i) => createBowler('', i)),
  totalRuns: 0,
  totalWickets: 0,
  totalOvers: 0,
  totalBalls: 0,
  extras: { wides: 0, noBalls: 0, total: 0 },
  currentBatsman1: 0,
  currentBatsman2: 1,
  onStrike: 0,
  currentBowler: 0,
  fallOfWickets: [],
  overHistory: [],
  currentOver: [],
  partnerships: [{ runs: 0, balls: 0, batsman1: 0, batsman2: 1 }],
})

const initialState = {
  matchSetup: {
    teamA: 'Team A',
    teamB: 'Team B',
    totalOvers: 20,
    playersPerTeam: 11,
    tossWinner: '',
    tossDecision: 'bat',
    location: '',
    dateTime: new Date().toISOString().slice(0, 16),
  },
  teams: [null, null],
  currentInnings: 0, // 0 = first, 1 = second
  battingTeamIndex: 0,
  bowlingTeamIndex: 1,
  target: null,
  matchStatus: 'setup', // setup, live, innings_break, completed
  winner: null,
  ballHistory: [],
  theme: 'dark',
  matchResult: '',
}

// Load saved state from localStorage
const loadState = () => {
  try {
    const saved = localStorage.getItem('crical_match')
    if (saved) {
      return JSON.parse(saved)
    }
  } catch (e) {
    console.error('Failed to load saved match:', e)
  }
  return initialState
}

function matchReducer(state, action) {
  switch (action.type) {
    case 'SET_MATCH_SETUP': {
      return { ...state, matchSetup: { ...state.matchSetup, ...action.payload } }
    }

    case 'START_MATCH': {
      const { teamA, teamB, playersPerTeam, tossWinner, tossDecision } = state.matchSetup
      let battingFirst, bowlingFirst

      if (tossWinner === teamA) {
        battingFirst = tossDecision === 'bat' ? 0 : 1
      } else {
        battingFirst = tossDecision === 'bat' ? 1 : 0
      }
      bowlingFirst = battingFirst === 0 ? 1 : 0

      const teams = [
        createTeam(teamA, playersPerTeam),
        createTeam(teamB, playersPerTeam),
      ]

      return {
        ...state,
        teams,
        battingTeamIndex: battingFirst,
        bowlingTeamIndex: bowlingFirst,
        currentInnings: 0,
        matchStatus: 'live',
        target: null,
        winner: null,
        ballHistory: [],
        matchResult: '',
      }
    }

    case 'UPDATE_PLAYER_NAMES': {
      const { teamIndex, players } = action.payload
      const teams = [...state.teams]
      teams[teamIndex] = {
        ...teams[teamIndex],
        players: players.map((name, i) => ({
          ...teams[teamIndex].players[i],
          name: name || `Player ${i + 1}`,
        })),
        bowlers: players.map((name, i) => ({
          ...teams[teamIndex].bowlers[i],
          name: name || `Player ${i + 1}`,
        })),
      }
      return { ...state, teams }
    }

    case 'SCORE_BALL': {
      const { runs, isWide, isNoBall, isWicket, dismissal } = action.payload
      const teams = JSON.parse(JSON.stringify(state.teams))
      const bat = teams[state.battingTeamIndex]
      const bowl = teams[state.bowlingTeamIndex]
      const bowler = bowl.bowlers[bat.currentBowler]
      const striker = bat.players[bat.onStrike]

      let ballEntry = { runs, isWide, isNoBall, isWicket, over: bat.totalOvers, ball: bat.totalBalls % 6 }
      const isLegalDelivery = !isWide && !isNoBall

      // Handle extras
      if (isWide) {
        bat.totalRuns += 1 + runs
        bat.extras.wides += 1 + runs
        bat.extras.total += 1 + runs
        bowler.runs += 1 + runs
        bat.currentOver.push(`${runs > 0 ? runs : ''}Wd`)
      } else if (isNoBall) {
        bat.totalRuns += 1 + runs
        bat.extras.noBalls += 1
        bat.extras.total += 1
        bowler.runs += 1 + runs
        striker.runs += runs
        if (runs > 0) striker.balls += 1
        if (runs === 4) striker.fours += 1
        if (runs === 6) striker.sixes += 1
        bat.currentOver.push(`${runs}+NB`)
      } else if (isWicket) {
        bat.totalWickets += 1
        bat.totalBalls += 1
        bowler.balls += 1
        bowler.wickets += 1
        striker.balls += 1
        striker.isOut = true
        striker.dismissal = dismissal || 'bowled'
        bat.fallOfWickets.push({
          wicket: bat.totalWickets,
          runs: bat.totalRuns,
          overs: `${bat.totalOvers}.${bat.totalBalls % 6}`,
          player: striker.name,
        })
        bat.currentOver.push('W')

        // Set next batsman
        const nextBatsman = bat.players.findIndex((p, i) =>
          i !== bat.currentBatsman1 && i !== bat.currentBatsman2 && !p.isOut
        )
        if (nextBatsman !== -1) {
          if (bat.onStrike === bat.currentBatsman1) {
            bat.currentBatsman1 = nextBatsman
            bat.onStrike = nextBatsman
          } else {
            bat.currentBatsman2 = nextBatsman
            bat.onStrike = nextBatsman
          }
          bat.partnerships.push({
            runs: 0,
            balls: 0,
            batsman1: bat.currentBatsman1,
            batsman2: bat.currentBatsman2,
          })
        }
      } else {
        // Normal scoring
        bat.totalRuns += runs
        bat.totalBalls += 1
        striker.runs += runs
        striker.balls += 1
        bowler.runs += runs
        bowler.balls += 1
        if (runs === 4) striker.fours += 1
        if (runs === 6) striker.sixes += 1
        bat.currentOver.push(runs.toString())
      }

      // Update partnership
      if (bat.partnerships.length > 0) {
        const lastP = bat.partnerships[bat.partnerships.length - 1]
        lastP.runs += runs + (isWide ? 1 : 0) + (isNoBall ? 1 : 0)
        if (!isWide) lastP.balls += 1
      }

      // Update strike rates
      bat.players.forEach(p => {
        p.strikeRate = p.balls > 0 ? ((p.runs / p.balls) * 100).toFixed(1) : 0
      })

      // Check if over is complete (6 legal balls)
      if (isLegalDelivery && bat.totalBalls % 6 === 0 && bat.totalBalls > 0) {
        bat.totalOvers += 1
        bowler.overs = Math.floor(bowler.balls / 6)
        bat.overHistory.push([...bat.currentOver])
        bat.currentOver = []
        // Rotate strike at end of over
        bat.onStrike = bat.onStrike === bat.currentBatsman1 ? bat.currentBatsman2 : bat.currentBatsman1
      }

      // Rotate strike on odd runs (not on wide/wicket)
      if (!isWide && !isWicket && runs % 2 !== 0) {
        bat.onStrike = bat.onStrike === bat.currentBatsman1 ? bat.currentBatsman2 : bat.currentBatsman1
      }

      // Update bowler economy
      bowl.bowlers.forEach(b => {
        const totalBowlerOvers = b.overs + (b.balls % 6) / 6
        b.economy = totalBowlerOvers > 0 ? (b.runs / totalBowlerOvers).toFixed(2) : 0
      })

      // Check innings/match end conditions
      let matchStatus = state.matchStatus
      let target = state.target
      let winner = state.winner
      let matchResult = state.matchResult
      let currentInnings = state.currentInnings
      const totalOversReached = bat.totalOvers >= state.matchSetup.totalOvers
      const allOut = bat.totalWickets >= state.matchSetup.playersPerTeam - 1

      if (state.currentInnings === 1 && target) {
        // Second innings - check if target reached
        if (bat.totalRuns >= target) {
          matchStatus = 'completed'
          winner = state.battingTeamIndex
          const wicketsLeft = state.matchSetup.playersPerTeam - 1 - bat.totalWickets
          matchResult = `${bat.name} won by ${wicketsLeft} wicket${wicketsLeft !== 1 ? 's' : ''}`
        } else if (totalOversReached || allOut) {
          matchStatus = 'completed'
          const runDiff = teams[state.bowlingTeamIndex].totalRuns - bat.totalRuns
          if (runDiff > 0) {
            winner = state.bowlingTeamIndex
            matchResult = `${teams[state.bowlingTeamIndex].name} won by ${runDiff} run${runDiff !== 1 ? 's' : ''}`
          } else if (runDiff === 0) {
            matchResult = 'Match Tied!'
            winner = null
          }
        }
      } else if (state.currentInnings === 0 && (totalOversReached || allOut)) {
        // First innings over
        matchStatus = 'innings_break'
        target = bat.totalRuns + 1
      }

      const ballHistoryEntry = {
        ...ballEntry,
        innings: state.currentInnings,
        batsman: striker.name,
        bowler: bowler.name,
        score: `${bat.totalRuns}/${bat.totalWickets}`,
      }

      return {
        ...state,
        teams,
        matchStatus,
        target,
        winner,
        matchResult,
        currentInnings,
        ballHistory: [...state.ballHistory, ballHistoryEntry],
      }
    }

    case 'SWITCH_INNINGS': {
      return {
        ...state,
        currentInnings: 1,
        battingTeamIndex: state.bowlingTeamIndex,
        bowlingTeamIndex: state.battingTeamIndex,
        matchStatus: 'live',
      }
    }

    case 'CHANGE_BOWLER': {
      const teams = JSON.parse(JSON.stringify(state.teams))
      teams[state.battingTeamIndex].currentBowler = action.payload
      return { ...state, teams }
    }

    case 'UNDO_BALL': {
      if (state.ballHistory.length === 0) return state
      // Simple undo - reload from localStorage previous state
      const saved = localStorage.getItem('crical_match_prev')
      if (saved) {
        return JSON.parse(saved)
      }
      return state
    }

    case 'TOGGLE_THEME': {
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' }
    }

    case 'RESET_MATCH': {
      localStorage.removeItem('crical_match')
      localStorage.removeItem('crical_match_prev')
      return initialState
    }

    case 'LOAD_STATE': {
      return action.payload
    }

    default:
      return state
  }
}

export function MatchProvider({ children }) {
  const [state, dispatch] = useReducer(matchReducer, loadState())

  // Save to localStorage on state change
  useEffect(() => {
    if (state.matchStatus !== 'setup') {
      const prev = localStorage.getItem('crical_match')
      if (prev) {
        localStorage.setItem('crical_match_prev', prev)
      }
      localStorage.setItem('crical_match', JSON.stringify(state))
    }
  }, [state])

  // Apply theme
  useEffect(() => {
    document.documentElement.className = state.theme
  }, [state.theme])

  return (
    <MatchContext.Provider value={{ state, dispatch }}>
      {children}
    </MatchContext.Provider>
  )
}

export function useMatch() {
  const context = useContext(MatchContext)
  if (!context) {
    throw new Error('useMatch must be used within a MatchProvider')
  }
  return context
}

export default MatchContext
