import { create } from 'zustand'
import { getQuestions } from '../data/questions/index.js'

/**
 * @type {any}
 */
export const useQuizStore = create((set, get) => ({
  session: null,

  startQuiz: (settings) => {
    const questions = getQuestions(
      settings.category,
      settings.difficulty,
      settings.questionCount
    )

    set({
      session: {
        category: settings.category,
        difficulty: settings.difficulty,
        questions,
        currentIndex: 0,
        answers: new Array(questions.length).fill(null),
        startTime: Date.now(),
        timePerQuestion: settings.timePerQuestion,
        isRevealed: false,
      },
    })
  },

  selectAnswer: (optionIndex) => {
    const { session } = get()
    if (!session) return

    const updatedAnswers = [...session.answers]
    updatedAnswers[session.currentIndex] = optionIndex

    set({
      session: {
        ...session,
        answers: updatedAnswers,
        isRevealed: true,
      },
    })
  },

  nextQuestion: () => {
    const { session } = get()
    if (!session) return

    set({
      session: {
        ...session,
        currentIndex: session.currentIndex + 1,
        isRevealed: false,
      },
    })
  },

  resetQuiz: () => {
    set({ session: null })
  },

  getScore: () => {
    const { session } = get()
    if (!session) return 0

    return session.answers.reduce((score, answer, index) => {
      if (answer === session.questions[index].correctAnswer) {
        return score + 1
      }
      return score
    }, 0)
  },

  getPercentage: () => {
    const { session } = get()
    if (!session || session.questions.length === 0) return 0

    const score = get().getScore()
    return (score / session.questions.length) * 100
  },

  isComplete: () => {
    const { session } = get()
    if (!session) return false

    const isLastQuestion =
      session.currentIndex >= session.questions.length - 1
    const lastAnswerGiven =
      session.answers[session.questions.length - 1] !== null

    return isLastQuestion && lastAnswerGiven
  },
}))
