import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getStats } from '../../utils/localStorage'
import AnimatedCounter from '../shared/AnimatedCounter'

const floatingEmojis = [
  { emoji: '\uD83E\uDDE0', x: '10%', y: '20%', delay: 0, duration: 6 },
  { emoji: '\u269B\uFE0F', x: '80%', y: '15%', delay: 0.5, duration: 7 },
  { emoji: '\uD83D\uDCBB', x: '85%', y: '65%', delay: 1, duration: 5.5 },
  { emoji: '\uD83D\uDCD0', x: '15%', y: '70%', delay: 1.5, duration: 6.5 },
  { emoji: '\uD83D\uDCDC', x: '70%', y: '80%', delay: 2, duration: 7.5 },
  { emoji: '\uD83C\uDF0D', x: '25%', y: '85%', delay: 0.8, duration: 5 },
]

export default function HeroSection() {
  const [stats, setStats] = useState({ totalQuizzes: 0, avgScore: 0, bestScore: 0 })

  useEffect(() => {
    setStats(getStats())
  }, [])

  return (
    <div className="relative text-center py-12 sm:py-16 mb-8">
      {/* Floating emojis background */}
      {floatingEmojis.map((item, i) => (
        <motion.span
          key={i}
          className="absolute text-2xl sm:text-3xl opacity-20 pointer-events-none select-none"
          style={{ left: item.x, top: item.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.1, 0.25, 0.1],
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
            scale: 1,
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            repeatType: 'loop',
            ease: 'easeInOut',
          }}
        >
          {item.emoji}
        </motion.span>
      ))}

      {/* Main heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1
          className={[
            'text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-4',
            'bg-gradient-to-r from-primary-400 via-accent-400 to-primary-500',
            'bg-clip-text text-transparent',
            'leading-tight',
          ].join(' ')}
        >
          QuizMaster
        </h1>
      </motion.div>

      {/* Subheading */}
      <motion.p
        className="text-lg sm:text-xl dark:text-white/60 text-gray-600 max-w-lg mx-auto mb-10"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        Challenge your knowledge across multiple subjects
      </motion.p>

      {/* Stats bar */}
      <motion.div
        className="flex items-center justify-center gap-6 sm:gap-10"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <StatItem
          label="Quizzes Taken"
          value={stats.totalQuizzes}
        />
        <div className="w-px h-10 dark:bg-white/10 bg-gray-300" />
        <StatItem
          label="Avg Score"
          value={Math.round(stats.avgScore)}
          suffix="%"
        />
        <div className="w-px h-10 dark:bg-white/10 bg-gray-300" />
        <StatItem
          label="Best Score"
          value={Math.round(stats.bestScore)}
          suffix="%"
        />
      </motion.div>
    </div>
  )
}

function StatItem({
  label,
  value,
  suffix = '',
}) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-2xl sm:text-3xl font-bold dark:text-white text-gray-900">
        <AnimatedCounter value={value} duration={1200} />
        {suffix}
      </span>
      <span className="text-xs sm:text-sm dark:text-white/50 text-gray-500 mt-0.5">
        {label}
      </span>
    </div>
  )
}
