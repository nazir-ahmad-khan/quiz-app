import { motion, AnimatePresence } from 'framer-motion'
import GlassCard from '../shared/GlassCard'
import OptionButton from './OptionButton'

const difficultyStyles = {
  easy: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  medium: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  hard: 'bg-red-500/20 text-red-400 border-red-500/30',
}

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  onSelectAnswer,
  selectedAnswer,
  isRevealed,
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.id}
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -60 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
      >
        <GlassCard className="p-6 sm:p-8 relative overflow-hidden">
          {/* Difficulty badge */}
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm dark:text-white/50 text-gray-500 font-medium">
              Question {questionNumber} of {totalQuestions}
            </span>
            <span
              className={[
                'px-3 py-1 rounded-full text-xs font-semibold border capitalize',
                difficultyStyles[question.difficulty] ?? '',
              ].join(' ')}
            >
              {question.difficulty}
            </span>
          </div>

          {/* Question text */}
          <h2 className="text-xl sm:text-2xl font-bold dark:text-white text-gray-900 mb-8 leading-relaxed">
            {question.question}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option, idx) => {
              const isCorrectOption = idx === question.correctAnswer
              let isCorrectValue = null

              if (isRevealed) {
                isCorrectValue = isCorrectOption
              }

              return (
                <OptionButton
                  key={idx}
                  label={option}
                  index={idx}
                  isSelected={selectedAnswer === idx}
                  isCorrect={isCorrectValue}
                  isRevealed={isRevealed}
                  disabled={isRevealed}
                  onClick={() => onSelectAnswer(idx)}
                />
              )
            })}
          </div>

          {/* Explanation */}
          <AnimatePresence>
            {isRevealed && question.explanation && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="overflow-hidden"
              >
                <div className="p-4 rounded-xl dark:bg-white/5 bg-blue-50/80 border dark:border-white/10 border-blue-200/50">
                  <div className="flex items-start gap-3">
                    <span className="text-lg flex-shrink-0 mt-0.5">
                      {'\uD83D\uDCA1'}
                    </span>
                    <div>
                      <p className="text-sm font-semibold dark:text-white/80 text-gray-700 mb-1">
                        Explanation
                      </p>
                      <p className="text-sm dark:text-white/60 text-gray-600 leading-relaxed">
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>
      </motion.div>
    </AnimatePresence>
  )
}
