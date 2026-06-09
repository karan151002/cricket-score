/**
 * Calculate current run rate
 */
export function calculateRunRate(runs, overs, balls) {
  const totalOvers = overs + balls / 6
  if (totalOvers === 0) return '0.00'
  return (runs / totalOvers).toFixed(2)
}

/**
 * Calculate required run rate
 */
export function calculateRequiredRunRate(target, currentRuns, totalOvers, oversPlayed, ballsPlayed) {
  const remainingRuns = target - currentRuns
  const remainingOvers = totalOvers - oversPlayed - ballsPlayed / 6
  if (remainingOvers <= 0) return '---'
  return (remainingRuns / remainingOvers).toFixed(2)
}

/**
 * Format overs display (e.g., 4.3)
 */
export function formatOvers(overs, balls) {
  return `${overs}.${balls % 6}`
}

/**
 * Get top batsman from a team
 */
export function getTopBatsman(players) {
  if (!players || players.length === 0) return null
  return [...players].sort((a, b) => b.runs - a.runs)[0]
}

/**
 * Get top bowler from a team
 */
export function getTopBowler(bowlers) {
  if (!bowlers || bowlers.length === 0) return null
  return [...bowlers].sort((a, b) => b.wickets - a.wickets || a.economy - b.economy)[0]
}

/**
 * Calculate net run rate
 */
export function calculateNRR(team1Runs, team1Overs, team2Runs, team2Overs) {
  if (team1Overs === 0 || team2Overs === 0) return 0
  return ((team1Runs / team1Overs) - (team2Runs / team2Overs)).toFixed(3)
}

/**
 * Get ball color based on runs
 */
export function getBallColor(ball) {
  if (ball === 'W') return 'bg-red-500 text-white'
  if (ball.includes('Wd')) return 'bg-yellow-500 text-black'
  if (ball.includes('NB')) return 'bg-orange-500 text-white'
  if (ball === '4') return 'bg-blue-500 text-white'
  if (ball === '6') return 'bg-purple-500 text-white'
  if (ball === '0') return 'bg-gray-500 text-white'
  return 'bg-green-500 text-white'
}

/**
 * Generate run rate data for graph
 */
export function generateRunRateData(overHistory, totalRuns) {
  let cumRuns = 0
  const data = overHistory.map((over, idx) => {
    const overRuns = over.reduce((sum, ball) => {
      const num = parseInt(ball)
      return sum + (isNaN(num) ? (ball === 'W' ? 0 : 1) : num)
    }, 0)
    cumRuns += overRuns
    return {
      over: idx + 1,
      runs: overRuns,
      cumulative: cumRuns,
      runRate: (cumRuns / (idx + 1)).toFixed(2),
    }
  })
  return data
}
