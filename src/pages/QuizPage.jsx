import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import GradientBackground from '../components/shared/GradientBackground'
import QuizHeader from '../components/quiz/QuizHeader'
import QuestionCard from '../components/quiz/QuestionCard'
import { useQuiz } from '../hooks/useQuiz'
import { categories } from '../data/questions'

export default function QuizPage() {
  const navigate = useNavigate()
  const {
    session,
    timeLeft,
    handleSelectAnswer,
    complete,
  } = useQuiz()

  // Redirect home if no session
  useEffect(() => {
    if (!session) {
      navigate('/', { replace: true })
    }
  }, [session, navigate])

  // Navigate to results when quiz is complete
  useEffect(() => {
    if (complete) {
      const timer = setTimeout(() => {
        navigate('/results')
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [complete, navigate])

  if (!session) return null

  const currentQuestion = session.questions[session.currentIndex]
  const categoryInfo = categories.find((c) => c.id === session.category)
  const categoryName = categoryInfo?.name ?? 'Quiz'

  if (!currentQuestion) return null

  return (
    <>
      <GradientBackground variant="quiz" />

      <div className="min-h-screen relative flex flex-col">
        {/* Header */}
        <div className="w-full max-w-2xl mx-auto px-4 pt-6">
          <QuizHeader
            categoryName={categoryName}
            questionNumber={session.currentIndex + 1}
            totalQuestions={session.questions.length}
            timeLeft={timeLeft}
            totalTime={session.timePerQuestion}
          />
        </div>

        {/* Question area */}
        <div className="flex-1 flex items-center justify-center px-4 py-8">
          <div className="w-full max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={session.currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                <QuestionCard
                  question={currentQuestion}
                  questionNumber={session.currentIndex + 1}
                  totalQuestions={session.questions.length}
                  onSelectAnswer={handleSelectAnswer}
                  selectedAnswer={session.answers[session.currentIndex]}
                  isRevealed={session.isRevealed}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </>
  )
}
