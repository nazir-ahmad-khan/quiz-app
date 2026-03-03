import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import GradientBackground from '../components/shared/GradientBackground'
import GlassCard from '../components/shared/GlassCard'
import Button from '../components/shared/Button'
import ScoreCircle from '../components/results/ScoreCircle'
import AnswerReview from '../components/results/AnswerReview'
import { useQuizStore } from '../stores/useQuizStore'
import { saveToLeaderboard } from '../utils/localStorage'
import { categories } from '../data/questions'

export default function ResultsPage() {
  const navigate = useNavigate()
  const { session, getScore, getPercentage, resetQuiz } = useQuizStore()

  const [playerName, setPlayerName] = useState('')
  const [isSaved, setIsSaved] = useState(false)
  const [showReview, setShowReview] = useState(false)

  // Redirect if no session
  useEffect(() => {
    if (!session) {
      navigate('/', { replace: true })
    }
  }, [session, navigate])

  const score = useMemo(() => getScore(), [session])
  const percentage = useMemo(() => getPercentage(), [session])

  if (!session) return null

  const categoryInfo = categories.find((c) => c.id === session.category)
  const totalQuestions = session.questions.length
  const timeTaken = Math.round((Date.now() - session.startTime) / 1000)
  const minutes = Math.floor(timeTaken / 60)
  const seconds = timeTaken % 60

  const handleSave = () => {
    if (!playerName.trim()) return

    saveToLeaderboard({
      playerName: playerName.trim(),
      category: session.category,
      difficulty: session.difficulty,
      score,
      totalQuestions,
      percentage,
    })
    setIsSaved(true)
  }

  const handlePlayAgain = () => {
    const cat = session.category
    const diff = session.difficulty
    const count = session.questions.length
    const time = session.timePerQuestion

    resetQuiz()

    navigate(`/setup/${cat}`, {
      state: { difficulty: diff, questionCount: count, timePerQuestion: time },
    })
  }

  const handleGoHome = () => {
    resetQuiz()
    navigate('/')
  }

  return (
    <>
      <GradientBackground variant="results" />

      <div className="min-h-screen relative px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Score circle */}
          <motion.div
            className="flex justify-center mb-8 pt-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <ScoreCircle percentage={percentage} />
          </motion.div>

          {/* Summary stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <GlassCard className="p-6 mb-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold dark:text-white text-gray-900">
                    {score}/{totalQuestions}
                  </p>
                  <p className="text-xs dark:text-white/50 text-gray-500 mt-1">
                    Correct Answers
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold dark:text-white text-gray-900">
                    {minutes > 0 ? `${minutes}m ` : ''}{seconds}s
                  </p>
                  <p className="text-xs dark:text-white/50 text-gray-500 mt-1">
                    Time Taken
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold dark:text-white text-gray-900 capitalize">
                    {session.difficulty}
                  </p>
                  <p className="text-xs dark:text-white/50 text-gray-500 mt-1">
                    Difficulty
                  </p>
                </div>
              </div>

              {/* Category info */}
              {categoryInfo && (
                <div className="mt-4 pt-4 border-t dark:border-white/10 border-gray-200 text-center">
                  <span className="text-sm dark:text-white/50 text-gray-500">
                    {categoryInfo.icon} {categoryInfo.name}
                  </span>
                </div>
              )}
            </GlassCard>
          </motion.div>

          {/* Save to leaderboard */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <GlassCard className="p-6 mb-6">
              <h3 className="text-lg font-bold dark:text-white text-gray-900 mb-4">
                Save Your Score
              </h3>
              {!isSaved ? (
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                    maxLength={20}
                    className={[
                      'flex-1 px-4 py-3 rounded-xl text-sm font-medium',
                      'dark:bg-white/10 bg-white/30',
                      'dark:text-white text-gray-800',
                      'dark:placeholder-white/30 placeholder-gray-400',
                      'border dark:border-white/10 border-gray-200',
                      'backdrop-blur-sm',
                      'outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500/50',
                      'transition-all duration-200',
                    ].join(' ')}
                  />
                  <Button
                    variant="primary"
                    onClick={handleSave}
                    disabled={!playerName.trim()}
                  >
                    Save
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-emerald-400">
                  <span className="text-lg">{'\u2713'}</span>
                  <span className="text-sm font-semibold">
                    Score saved to leaderboard!
                  </span>
                </div>
              )}
            </GlassCard>
          </motion.div>

          {/* Answer review */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="mb-6"
          >
            <button
              type="button"
              onClick={() => setShowReview(!showReview)}
              className={[
                'w-full flex items-center justify-between p-4 rounded-xl',
                'dark:bg-white/5 bg-white/25 backdrop-blur-sm',
                'border dark:border-white/10 border-gray-200',
                'cursor-pointer transition-colors duration-200',
                'hover:dark:bg-white/10 hover:bg-white/30',
              ].join(' ')}
            >
              <span className="text-sm font-semibold dark:text-white text-gray-800">
                {showReview ? 'Hide' : 'Show'} Answer Review
              </span>
              <motion.span
                className="dark:text-white/40 text-gray-400"
                animate={{ rotate: showReview ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {'\u25BE'}
              </motion.span>
            </button>

            {showReview && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
                className="mt-3"
              >
                <AnswerReview
                  questions={session.questions}
                  answers={session.answers}
                />
              </motion.div>
            )}
          </motion.div>

          {/* Action buttons */}
          <motion.div
            className="flex gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.5 }}
          >
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={handlePlayAgain}
            >
              Play Again
            </Button>
            <Button
              variant="secondary"
              size="lg"
              fullWidth
              onClick={handleGoHome}
            >
              Home
            </Button>
          </motion.div>
        </div>
      </div>
    </>
  )
}
