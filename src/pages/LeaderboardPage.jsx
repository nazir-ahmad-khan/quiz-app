import { useState, useMemo, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import GradientBackground from '../components/shared/GradientBackground'
import GlassCard from '../components/shared/GlassCard'
import Button from '../components/shared/Button'
import { getLeaderboard, clearLeaderboard } from '../utils/localStorage'
import { categories } from '../data/questions'

const difficultyColors = {
  easy: 'text-emerald-400',
  medium: 'text-amber-400',
  hard: 'text-red-400',
}

const rankStyles = {
  1: 'text-yellow-400 font-extrabold text-lg',
  2: 'text-gray-300 font-bold',
  3: 'text-amber-600 font-bold',
}

const rankEmojis = {
  1: '\uD83E\uDD47',
  2: '\uD83E\uDD48',
  3: '\uD83E\uDD49',
}

export default function LeaderboardPage() {
  const navigate = useNavigate()
  const [entries, setEntries] = useState(getLeaderboard)
  const [filter, setFilter] = useState('all')
  const [showConfirmClear, setShowConfirmClear] = useState(false)

  const filteredEntries = useMemo(() => {
    let result = [...entries]

    if (filter !== 'all') {
      result = result.filter((e) => e.category === filter)
    }

    // Sort by percentage descending, then by date
    result.sort((a, b) => {
      if (b.percentage !== a.percentage) return b.percentage - a.percentage
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    })

    return result
  }, [entries, filter])

  const handleClear = useCallback(() => {
    clearLeaderboard()
    setEntries([])
    setShowConfirmClear(false)
  }, [])

  const getCategoryName = (categoryId) => {
    return categories.find((c) => c.id === categoryId)?.name ?? categoryId
  }

  const getCategoryIcon = (categoryId) => {
    return categories.find((c) => c.id === categoryId)?.icon ?? ''
  }

  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr)
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    } catch {
      return dateStr
    }
  }

  return (
    <>
      <GradientBackground variant="default" />

      <div className="min-h-screen relative px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            className="flex items-center justify-between mb-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/')}
              >
                {'\u2190'} Home
              </Button>
              <h1 className="text-2xl sm:text-3xl font-bold dark:text-white text-gray-900">
                {'\uD83C\uDFC6'} Leaderboard
              </h1>
            </div>

            {entries.length > 0 && (
              <div className="relative">
                {!showConfirmClear ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowConfirmClear(true)}
                  >
                    Clear All
                  </Button>
                ) : (
                  <motion.div
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <span className="text-xs dark:text-white/60 text-gray-500">
                      Are you sure?
                    </span>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={handleClear}
                    >
                      Yes, Clear
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowConfirmClear(false)}
                    >
                      Cancel
                    </Button>
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>

          {/* Filter tabs */}
          <motion.div
            className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <FilterTab
              label="All"
              isActive={filter === 'all'}
              onClick={() => setFilter('all')}
            />
            {categories.map((cat) => (
              <FilterTab
                key={cat.id}
                label={`${cat.icon} ${cat.name}`}
                isActive={filter === cat.id}
                onClick={() => setFilter(cat.id)}
              />
            ))}
          </motion.div>

          {/* Leaderboard content */}
          <AnimatePresence mode="wait">
            {filteredEntries.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <GlassCard className="p-12 text-center">
                  <span className="text-5xl block mb-4">{'\uD83D\uDCED'}</span>
                  <h3 className="text-lg font-bold dark:text-white text-gray-800 mb-2">
                    No Entries Yet
                  </h3>
                  <p className="text-sm dark:text-white/50 text-gray-500 mb-6">
                    Complete a quiz and save your score to appear here!
                  </p>
                  <Button variant="primary" onClick={() => navigate('/')}>
                    Take a Quiz
                  </Button>
                </GlassCard>
              </motion.div>
            ) : (
              <motion.div
                key="table"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <GlassCard className="overflow-hidden">
                  {/* Table header */}
                  <div className="hidden sm:grid grid-cols-12 gap-3 px-6 py-3 border-b dark:border-white/10 border-gray-200">
                    <span className="col-span-1 text-xs font-semibold dark:text-white/40 text-gray-500 uppercase tracking-wider">
                      #
                    </span>
                    <span className="col-span-3 text-xs font-semibold dark:text-white/40 text-gray-500 uppercase tracking-wider">
                      Name
                    </span>
                    <span className="col-span-3 text-xs font-semibold dark:text-white/40 text-gray-500 uppercase tracking-wider">
                      Category
                    </span>
                    <span className="col-span-2 text-xs font-semibold dark:text-white/40 text-gray-500 uppercase tracking-wider">
                      Difficulty
                    </span>
                    <span className="col-span-1 text-xs font-semibold dark:text-white/40 text-gray-500 uppercase tracking-wider text-right">
                      Score
                    </span>
                    <span className="col-span-2 text-xs font-semibold dark:text-white/40 text-gray-500 uppercase tracking-wider text-right">
                      Date
                    </span>
                  </div>

                  {/* Rows */}
                  <div className="divide-y dark:divide-white/5 divide-gray-100">
                    {filteredEntries.map((entry, idx) => {
                      const rank = idx + 1

                      return (
                        <motion.div
                          key={entry.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.03 }}
                          className={[
                            'px-6 py-4',
                            rank <= 3
                              ? 'dark:bg-white/[0.03] bg-white/20'
                              : '',
                          ].join(' ')}
                        >
                          {/* Desktop layout */}
                          <div className="hidden sm:grid grid-cols-12 gap-3 items-center">
                            <span
                              className={[
                                'col-span-1',
                                rankStyles[rank] ??
                                  'dark:text-white/50 text-gray-500 text-sm',
                              ].join(' ')}
                            >
                              {rankEmojis[rank] ?? rank}
                            </span>
                            <span className="col-span-3 text-sm font-semibold dark:text-white text-gray-800 truncate">
                              {entry.playerName}
                            </span>
                            <span className="col-span-3 text-sm dark:text-white/60 text-gray-600 truncate">
                              {getCategoryIcon(entry.category)}{' '}
                              {getCategoryName(entry.category)}
                            </span>
                            <span
                              className={[
                                'col-span-2 text-sm capitalize font-medium',
                                difficultyColors[entry.difficulty] ?? '',
                              ].join(' ')}
                            >
                              {entry.difficulty}
                            </span>
                            <span className="col-span-1 text-sm font-bold dark:text-white text-gray-900 text-right">
                              {Math.round(entry.percentage)}%
                            </span>
                            <span className="col-span-2 text-xs dark:text-white/40 text-gray-500 text-right">
                              {formatDate(entry.date)}
                            </span>
                          </div>

                          {/* Mobile layout */}
                          <div className="sm:hidden flex items-center gap-3">
                            <span
                              className={[
                                'flex-shrink-0 w-8 text-center',
                                rankStyles[rank] ??
                                  'dark:text-white/50 text-gray-500 text-sm',
                              ].join(' ')}
                            >
                              {rankEmojis[rank] ?? rank}
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold dark:text-white text-gray-800 truncate">
                                {entry.playerName}
                              </p>
                              <p className="text-xs dark:text-white/40 text-gray-500">
                                {getCategoryIcon(entry.category)}{' '}
                                {getCategoryName(entry.category)}{' '}
                                <span
                                  className={[
                                    'capitalize',
                                    difficultyColors[entry.difficulty] ?? '',
                                  ].join(' ')}
                                >
                                  {'\u00B7'} {entry.difficulty}
                                </span>
                              </p>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <p className="text-sm font-bold dark:text-white text-gray-900">
                                {Math.round(entry.percentage)}%
                              </p>
                              <p className="text-xs dark:text-white/40 text-gray-500">
                                {formatDate(entry.date)}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  )
}

function FilterTab({
  label,
  isActive,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
        'border backdrop-blur-sm cursor-pointer whitespace-nowrap',
        isActive
          ? [
              'dark:bg-white/15 bg-white/70',
              'border-primary-500/50',
              'dark:text-white text-gray-900',
              'ring-1 ring-primary-500/30',
            ].join(' ')
          : [
              'dark:bg-white/5 bg-white/25',
              'dark:border-white/10 border-gray-200',
              'dark:text-white/60 text-gray-500',
              'hover:dark:bg-white/10 hover:bg-white/40',
            ].join(' '),
      ].join(' ')}
    >
      {label}
    </button>
  )
}
