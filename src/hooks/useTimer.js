import { useState, useEffect, useCallback, useRef } from 'react'

/**
 * @param {number} totalTime
 * @param {() => void} onTimeUp
 * @param {boolean} isActive
 * @returns {{ timeLeft: number, resetTimer: () => void }}
 */
export function useTimer(totalTime, onTimeUp, isActive) {
  const [timeLeft, setTimeLeft] = useState(totalTime)
  const onTimeUpRef = useRef(onTimeUp)

  // Keep the callback ref up to date without triggering effect re-runs
  useEffect(() => {
    onTimeUpRef.current = onTimeUp
  }, [onTimeUp])

  useEffect(() => {
    if (!isActive) return

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          onTimeUpRef.current()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isActive])

  const resetTimer = useCallback(() => {
    setTimeLeft(totalTime)
  }, [totalTime])

  return { timeLeft, resetTimer }
}
