import { useCallback, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuizStore } from '../stores/useQuizStore'
import { useTimer } from './useTimer'

/**
 * @returns {Object}
 */
export function useQuiz() {
  const navigate = useNavigate()
  const store = useQuizStore()
  const { session, selectAnswer, nextQuestion, resetQuiz, getScore, getPercentage, isComplete } =
    store

  const autoAdvanceTimer = useRef(null)

  const handleNext = useCallback(() => {
    if (!session) return

    const isLastQuestion = session.currentIndex >= session.questions.length - 1

    if (isLastQuestion) {
      navigate('/results')
    } else {
      nextQuestion()
      resetTimer()
    }
  }, [session, nextQuestion, navigate])

  const handleTimeUp = useCallback(() => {
    if (!session) return

    // Select null (skip) by marking the answer as -1 to indicate timeout,
    // but since answers are (number | null)[], we call selectAnswer with
    // a sentinel then auto-advance. We treat time-up as no answer.
    selectAnswer(-1)

    autoAdvanceTimer.current = setTimeout(() => {
      handleNext()
    }, 1500)
  }, [session, selectAnswer, handleNext])

  const isActive =
    session !== null && !session.isRevealed && !isComplete()

  const { timeLeft, resetTimer } = useTimer(
    session?.timePerQuestion ?? 30,
    handleTimeUp,
    isActive
  )

  const handleSelectAnswer = useCallback(
    (index) => {
      if (!session || session.isRevealed) return

      selectAnswer(index)

      // Clear any existing auto-advance timer
      if (autoAdvanceTimer.current) {
        clearTimeout(autoAdvanceTimer.current)
      }

      // Auto-advance after 1500ms delay
      autoAdvanceTimer.current = setTimeout(() => {
        handleNext()
      }, 1500)
    },
    [session, selectAnswer, handleNext]
  )

  return {
    session,
    timeLeft,
    score: getScore(),
    percentage: getPercentage(),
    complete: isComplete(),
    handleSelectAnswer,
    handleNext,
    handleTimeUp,
    resetQuiz,
    resetTimer,
  }
}
