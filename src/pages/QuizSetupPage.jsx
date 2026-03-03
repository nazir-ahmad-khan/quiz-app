import { useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import GradientBackground from '../components/shared/GradientBackground'
import GlassCard from '../components/shared/GlassCard'
import Button from '../components/shared/Button'
import { categories } from '../data/questions'
import { useQuizStore } from '../stores/useQuizStore'

const difficulties = [
  { value: 'easy', label: 'Easy', emoji: '\uD83C\uDF3F' },
  { value: 'medium', label: 'Medium', emoji: '\uD83D\uDD25' },
  { value: 'hard', label: 'Hard', emoji: '\uD83D\uDCA0' },
]

const questionCounts = [5, 10, 15]
const timeOptions = [15, 30, 60]

export default function QuizSetupPage() {
  const { categoryId } = useParams()
  const navigate = useNavigate()
  const { startQuiz } = useQuizStore()

  const category = useMemo(
    () => categories.find((c) => c.id === categoryId),
    [categoryId]
  )

  const [difficulty, setDifficulty] = useState('medium')
  const [questionCount, setQuestionCount] = useState(10)
  const [timePerQuestion, setTimePerQuestion] = useState(30)

  if (!category) {
    return (
      <>
        <GradientBackground variant="default" />
        <div className="min-h-screen flex items-center justify-center">
          <GlassCard className="p-8 text-center">
            <p className="dark:text-white text-gray-800 mb-4 text-lg">
              Category not found
            </p>
            <Button onClick={() => navigate('/')}>Go Home</Button>
          </GlassCard>
        </div>
      </>
    )
  }

  const handleStartQuiz = () => {
    startQuiz({
      category: category.id,
      difficulty,
      questionCount,
      timePerQuestion,
    })
    navigate('/quiz')
  }

  return (
    <>
      <GradientBackground variant="default" />

      <div className="min-h-screen relative flex items-center justify-center px-4 py-8">
        <motion.div
          className="w-full max-w-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Back button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/')}
            className="mb-6"
          >
            {'\u2190'} Back to Home
          </Button>

          <GlassCard className="p-6 sm:p-8">
            {/* Category banner */}
            <div className="text-center mb-8">
              <div
                className={[
                  'inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-4',
                  `bg-gradient-to-br ${category.gradient}`,
                  'shadow-lg',
                ].join(' ')}
              >
                <span className="text-4xl">{category.icon}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold dark:text-white text-gray-900">
                {category.name}
              </h1>
              <p className="text-sm dark:text-white/50 text-gray-500 mt-1">
                {category.description}
              </p>
            </div>

            {/* Difficulty selector */}
            <div className="mb-6">
              <label className="block text-sm font-semibold dark:text-white/70 text-gray-700 mb-3">
                Difficulty
              </label>
              <div className="flex gap-2">
                {difficulties.map((d) => (
                  <button
                    key={d.value}
                    type="button"
                    onClick={() => setDifficulty(d.value)}
                    className={[
                      'flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200',
                      'border backdrop-blur-sm cursor-pointer',
                      difficulty === d.value
                        ? [
                            'dark:bg-white/15 bg-white/70',
                            'border-primary-500/50',
                            'dark:text-white text-gray-900',
                            'ring-2 ring-primary-500/30',
                            'shadow-lg',
                          ].join(' ')
                        : [
                            'dark:bg-white/5 bg-white/25',
                            'dark:border-white/10 border-gray-200',
                            'dark:text-white/60 text-gray-500',
                            'hover:dark:bg-white/10 hover:bg-white/40',
                          ].join(' '),
                    ].join(' ')}
                  >
                    <span className="block text-lg mb-0.5">{d.emoji}</span>
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Question count */}
            <div className="mb-6">
              <label className="block text-sm font-semibold dark:text-white/70 text-gray-700 mb-3">
                Number of Questions
              </label>
              <div className="flex gap-2">
                {questionCounts.map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setQuestionCount(count)}
                    className={[
                      'flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200',
                      'border backdrop-blur-sm cursor-pointer',
                      questionCount === count
                        ? [
                            'dark:bg-white/15 bg-white/70',
                            'border-primary-500/50',
                            'dark:text-white text-gray-900',
                            'ring-2 ring-primary-500/30',
                          ].join(' ')
                        : [
                            'dark:bg-white/5 bg-white/25',
                            'dark:border-white/10 border-gray-200',
                            'dark:text-white/60 text-gray-500',
                            'hover:dark:bg-white/10 hover:bg-white/40',
                          ].join(' '),
                    ].join(' ')}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            {/* Time per question */}
            <div className="mb-8">
              <label className="block text-sm font-semibold dark:text-white/70 text-gray-700 mb-3">
                Time per Question
              </label>
              <div className="flex gap-2">
                {timeOptions.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setTimePerQuestion(time)}
                    className={[
                      'flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200',
                      'border backdrop-blur-sm cursor-pointer',
                      timePerQuestion === time
                        ? [
                            'dark:bg-white/15 bg-white/70',
                            'border-primary-500/50',
                            'dark:text-white text-gray-900',
                            'ring-2 ring-primary-500/30',
                          ].join(' ')
                        : [
                            'dark:bg-white/5 bg-white/25',
                            'dark:border-white/10 border-gray-200',
                            'dark:text-white/60 text-gray-500',
                            'hover:dark:bg-white/10 hover:bg-white/40',
                          ].join(' '),
                    ].join(' ')}
                  >
                    {time}s
                  </button>
                ))}
              </div>
            </div>

            {/* Start button */}
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={handleStartQuiz}
            >
              Start Quiz
            </Button>
          </GlassCard>
        </motion.div>
      </div>
    </>
  )
}
