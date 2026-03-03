import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GlassCard from '../shared/GlassCard'

const optionLetters = ['A', 'B', 'C', 'D']

export default function AnswerReview({ questions, answers }) {
  const [expandedIndex, setExpandedIndex] = useState(null)

  const toggleExpand = (index) => {
    setExpandedIndex((prev) => (prev === index ? null : index))
  }

  return (
    <div className="space-y-3">
      {questions.map((question, qIdx) => {
        const userAnswer = answers[qIdx]
        const isCorrect = userAnswer === question.correctAnswer
        const isExpanded = expandedIndex === qIdx
        const isSkipped = userAnswer === null || userAnswer === -1

        return (
          <GlassCard key={question.id} className="overflow-hidden">
            {/* Header - always visible */}
            <button
              type="button"
              className="w-full flex items-center gap-4 p-4 text-left cursor-pointer"
              onClick={() => toggleExpand(qIdx)}
            >
              {/* Status indicator */}
              <div
                className={[
                  'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold',
                  isSkipped
                    ? 'bg-gray-500/20 text-gray-400'
                    : isCorrect
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-red-500/20 text-red-400',
                ].join(' ')}
              >
                {isSkipped ? '-' : isCorrect ? '\u2713' : '\u2717'}
              </div>

              {/* Question text */}
              <div className="flex-1 min-w-0">
                <p className="text-sm dark:text-white/80 text-gray-800 font-medium truncate">
                  {qIdx + 1}. {question.question}
                </p>
                {!isExpanded && (
                  <p className="text-xs dark:text-white/40 text-gray-500 mt-0.5">
                    {isSkipped
                      ? 'Skipped'
                      : isCorrect
                        ? 'Correct'
                        : `Your answer: ${optionLetters[userAnswer ?? 0]}. ${question.options[userAnswer ?? 0]}`}
                  </p>
                )}
              </div>

              {/* Expand arrow */}
              <motion.span
                className="flex-shrink-0 dark:text-white/40 text-gray-400 text-lg"
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {'\u25BE'}
              </motion.span>
            </button>

            {/* Expanded content */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 space-y-3">
                    {/* Separator */}
                    <div className="dark:border-white/10 border-gray-200 border-t" />

                    {/* Full question */}
                    <p className="text-sm dark:text-white/70 text-gray-700 font-medium">
                      {question.question}
                    </p>

                    {/* All options */}
                    <div className="space-y-2">
                      {question.options.map((option, oIdx) => {
                        const isThisCorrect = oIdx === question.correctAnswer
                        const isUserAnswer = oIdx === userAnswer

                        let optionStyle =
                          'dark:bg-white/5 bg-gray-50 dark:border-white/5 border-gray-200/50'
                        let textStyle = 'dark:text-white/50 text-gray-500'

                        if (isThisCorrect) {
                          optionStyle =
                            'dark:bg-emerald-500/10 bg-emerald-50 border-emerald-500/30'
                          textStyle = 'text-emerald-500 dark:text-emerald-400 font-semibold'
                        } else if (isUserAnswer && !isThisCorrect) {
                          optionStyle =
                            'dark:bg-red-500/10 bg-red-50 border-red-500/30'
                          textStyle = 'text-red-500 dark:text-red-400'
                        }

                        return (
                          <div
                            key={oIdx}
                            className={[
                              'flex items-center gap-3 p-2.5 rounded-lg border text-sm',
                              optionStyle,
                            ].join(' ')}
                          >
                            <span
                              className={[
                                'flex-shrink-0 w-6 h-6 rounded text-xs font-bold',
                                'flex items-center justify-center',
                                isThisCorrect
                                  ? 'bg-emerald-500/20 text-emerald-400'
                                  : isUserAnswer && !isThisCorrect
                                    ? 'bg-red-500/20 text-red-400'
                                    : 'dark:bg-white/10 bg-gray-200 dark:text-white/40 text-gray-500',
                              ].join(' ')}
                            >
                              {optionLetters[oIdx]}
                            </span>
                            <span className={textStyle}>{option}</span>
                            {isThisCorrect && (
                              <span className="ml-auto text-emerald-400 text-xs font-semibold">
                                Correct
                              </span>
                            )}
                            {isUserAnswer && !isThisCorrect && (
                              <span className="ml-auto text-red-400 text-xs font-semibold">
                                Your answer
                              </span>
                            )}
                          </div>
                        )
                      })}
                    </div>

                    {/* Explanation */}
                    {question.explanation && (
                      <div className="p-3 rounded-lg dark:bg-white/5 bg-blue-50/80 border dark:border-white/10 border-blue-200/50">
                        <p className="text-xs font-semibold dark:text-white/60 text-gray-600 mb-1">
                          Explanation
                        </p>
                        <p className="text-sm dark:text-white/50 text-gray-600 leading-relaxed">
                          {question.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        )
      })}
    </div>
  )
}
