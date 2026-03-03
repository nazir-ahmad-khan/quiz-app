/**
 * @param {number} percentage
 * @returns {{ grade: string, label: string, color: string }}
 */
export function getGrade(percentage) {
  if (percentage >= 95) {
    return { grade: 'A+', label: 'Excellent!', color: 'text-emerald-500' }
  }
  if (percentage >= 85) {
    return { grade: 'A', label: 'Great!', color: 'text-green-500' }
  }
  if (percentage >= 75) {
    return { grade: 'B', label: 'Good job!', color: 'text-lime-500' }
  }
  if (percentage >= 60) {
    return { grade: 'C', label: 'Not bad!', color: 'text-yellow-500' }
  }
  if (percentage >= 40) {
    return { grade: 'D', label: 'Keep trying!', color: 'text-orange-500' }
  }
  return { grade: 'F', label: 'Study more!', color: 'text-red-500' }
}

/**
 * Returns a multiplier between 1.0 and 2.0 based on how quickly
 * the question was answered. Answering instantly yields 2.0;
 * using all the time yields 1.0.
 * @param {number} timeLeft
 * @param {number} totalTime
 * @returns {number}
 */
export function getTimeBonusMultiplier(timeLeft, totalTime) {
  if (totalTime <= 0) return 1.0

  const ratio = Math.max(0, Math.min(timeLeft / totalTime, 1))
  return 1.0 + ratio
}
