import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import AnimatedCounter from '../shared/AnimatedCounter'
import { getGrade } from '../../utils/scoring'

/** Simple confetti burst using absolutely positioned particles. */
function ConfettiBurst() {
  const particles = Array.from({ length: 40 }, (_, i) => {
    const angle = (i / 40) * 360
    const distance = 120 + Math.random() * 100
    const rad = (angle * Math.PI) / 180
    const x = Math.cos(rad) * distance
    const y = Math.sin(rad) * distance
    const colors = [
      'bg-yellow-400',
      'bg-pink-500',
      'bg-blue-400',
      'bg-green-400',
      'bg-purple-500',
      'bg-orange-400',
    ]
    const color = colors[i % colors.length]
    const size = 4 + Math.random() * 6
    const delay = Math.random() * 0.3

    return { x, y, color, size, delay, angle }
  })

  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible">
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${p.color}`}
          style={{
            width: p.size,
            height: p.size,
            left: '50%',
            top: '50%',
            marginLeft: -p.size / 2,
            marginTop: -p.size / 2,
          }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{
            x: p.x,
            y: p.y,
            opacity: 0,
            scale: 0,
            rotate: p.angle,
          }}
          transition={{
            duration: 1.2 + Math.random() * 0.5,
            delay: p.delay,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  )
}

export default function ScoreCircle({ percentage, className = '' }) {
  const [showConfetti, setShowConfetti] = useState(false)
  const grade = getGrade(percentage)

  // SVG circle configuration
  const size = 220
  const strokeWidth = 12
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - percentage / 100)

  // Determine ring color based on grade
  const getRingColor = () => {
    if (percentage >= 85) return '#22c55e'
    if (percentage >= 60) return '#f59e0b'
    return '#ef4444'
  }

  useEffect(() => {
    if (percentage >= 80) {
      const timer = setTimeout(() => setShowConfetti(true), 800)
      return () => clearTimeout(timer)
    }
  }, [percentage])

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      {/* Confetti */}
      {showConfetti && <ConfettiBurst />}

      {/* Glow behind the circle */}
      <div
        className="absolute w-48 h-48 rounded-full blur-3xl opacity-30"
        style={{ backgroundColor: getRingColor() }}
      />

      {/* SVG Circle */}
      <div className="relative">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
        >
          {/* Background track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            className="dark:stroke-white/10 stroke-gray-200"
            strokeWidth={strokeWidth}
          />

          {/* Animated progress arc */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={getRingColor()}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
            style={{ filter: `drop-shadow(0 0 8px ${getRingColor()})` }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-extrabold dark:text-white text-gray-900">
            <AnimatedCounter value={Math.round(percentage)} duration={1500} />
            <span className="text-2xl font-bold dark:text-white/60 text-gray-500">
              %
            </span>
          </span>
        </div>
      </div>

      {/* Grade badge */}
      <motion.div
        className="mt-4 flex flex-col items-center gap-1"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.5 }}
      >
        <span
          className={`text-3xl font-extrabold ${grade.color}`}
        >
          {grade.grade}
        </span>
        <span className="text-sm dark:text-white/60 text-gray-500 font-medium">
          {grade.label}
        </span>
      </motion.div>
    </div>
  )
}
