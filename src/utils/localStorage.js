const LEADERBOARD_KEY = 'quiz-leaderboard'

/**
 * @returns {any[]}
 */
export function getLeaderboard() {
  try {
    const data = localStorage.getItem(LEADERBOARD_KEY)
    if (!data) return []
    return JSON.parse(data)
  } catch {
    return []
  }
}

/**
 * @param {any} entry
 * @returns {any}
 */
export function saveToLeaderboard(entry) {
  const leaderboard = getLeaderboard()

  const newEntry = {
    ...entry,
    id: Date.now().toString(),
    date: new Date().toISOString(),
  }

  leaderboard.push(newEntry)
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard))

  return newEntry
}

/**
 * @returns {{ totalQuizzes: number, avgScore: number, bestScore: number }}
 */
export function getStats() {
  const leaderboard = getLeaderboard()

  if (leaderboard.length === 0) {
    return { totalQuizzes: 0, avgScore: 0, bestScore: 0 }
  }

  const totalQuizzes = leaderboard.length
  const totalPercentage = leaderboard.reduce(
    (sum, entry) => sum + entry.percentage,
    0
  )
  const avgScore = totalPercentage / totalQuizzes
  const bestScore = Math.max(...leaderboard.map((entry) => entry.percentage))

  return { totalQuizzes, avgScore, bestScore }
}

/**
 * @returns {void}
 */
export function clearLeaderboard() {
  localStorage.removeItem(LEADERBOARD_KEY)
}
