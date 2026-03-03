import { motion } from 'framer-motion'
import GlassCard from '../shared/GlassCard'

export default function CategoryCard({
  category,
  onClick,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      <GlassCard
        hover
        className="p-6 cursor-pointer relative overflow-hidden group"
        onClick={onClick}
      >
        {/* Gradient accent strip */}
        <div
          className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${category.gradient}`}
        />

        {/* Background gradient glow */}
        <div
          className={[
            'absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-0',
            'group-hover:opacity-20 transition-opacity duration-500',
            `bg-gradient-to-br ${category.gradient}`,
            'blur-3xl',
          ].join(' ')}
        />

        {/* Icon */}
        <motion.div
          className="text-5xl mb-4"
          whileHover={{
            y: [0, -6, 0],
            transition: { duration: 0.5, ease: 'easeInOut' },
          }}
        >
          {category.icon}
        </motion.div>

        {/* Name */}
        <h3 className="text-lg font-bold dark:text-white text-gray-900 mb-1">
          {category.name}
        </h3>

        {/* Description */}
        <p className="text-sm dark:text-white/60 text-gray-600 mb-4 leading-relaxed line-clamp-2">
          {category.description}
        </p>

        {/* Question count badge */}
        <div className="flex items-center justify-between">
          <span
            className={[
              'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold',
              'dark:bg-white/10 bg-gray-100 dark:text-white/70 text-gray-600',
            ].join(' ')}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
            {category.questionCount} questions
          </span>

          <motion.span
            className="text-sm dark:text-white/40 text-gray-400 group-hover:dark:text-white/70 group-hover:text-gray-600 transition-colors"
            initial={{ x: 0 }}
            whileHover={{ x: 4 }}
          >
            {'\u2192'}
          </motion.span>
        </div>
      </GlassCard>
    </motion.div>
  )
}
