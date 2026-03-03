import { motion } from 'framer-motion'

const optionLetters = ['A', 'B', 'C', 'D']

export default function OptionButton({
  label,
  index,
  isSelected,
  isCorrect,
  isRevealed,
  disabled,
  onClick,
}) {
  const letter = optionLetters[index] ?? String(index + 1)

  const getStyles = () => {
    if (!isRevealed) {
      if (isSelected) {
        return [
          'border-primary-500 dark:border-primary-400',
          'dark:bg-primary-500/20 bg-primary-100',
          'ring-2 ring-primary-500/40',
        ].join(' ')
      }
      return [
        'dark:border-white/10 border-gray-200',
        'dark:bg-white/5 bg-white/30',
        'dark:hover:bg-white/10 hover:bg-white/50',
        'dark:hover:border-white/20 hover:border-gray-300',
      ].join(' ')
    }

    // Revealed states
    if (isCorrect === true) {
      return [
        'border-emerald-500 dark:border-emerald-400',
        'dark:bg-emerald-500/20 bg-emerald-50',
        'ring-2 ring-emerald-500/40',
      ].join(' ')
    }

    if (isSelected && isCorrect === false) {
      return [
        'border-red-500 dark:border-red-400',
        'dark:bg-red-500/20 bg-red-50',
        'ring-2 ring-red-500/40',
      ].join(' ')
    }

    // Non-selected wrong options when revealed
    return [
      'dark:border-white/5 border-gray-200/50',
      'dark:bg-white/[0.02] bg-white/30',
      'opacity-50',
    ].join(' ')
  }

  const getLetterStyles = () => {
    if (!isRevealed) {
      if (isSelected) {
        return 'bg-primary-500 text-white'
      }
      return 'dark:bg-white/10 bg-gray-200 dark:text-white text-gray-700'
    }

    if (isCorrect === true) {
      return 'bg-emerald-500 text-white'
    }

    if (isSelected && isCorrect === false) {
      return 'bg-red-500 text-white'
    }

    return 'dark:bg-white/5 bg-gray-100 dark:text-white/30 text-gray-400'
  }

  const getIcon = () => {
    if (!isRevealed) return null
    if (isCorrect === true) return '\u2713'
    if (isSelected && isCorrect === false) return '\u2717'
    return null
  }

  const icon = getIcon()

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={[
        'w-full flex items-center gap-4 p-4 rounded-xl border',
        'backdrop-blur-sm transition-colors duration-200',
        'cursor-pointer select-none text-left',
        disabled && !isRevealed ? 'cursor-not-allowed' : '',
        getStyles(),
      ].join(' ')}
      whileHover={disabled ? undefined : { scale: 1.01, y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.99 }}
      animate={
        isRevealed && isSelected && isCorrect === false
          ? {
              x: [0, -8, 8, -6, 6, -3, 3, 0],
            }
          : isRevealed && isCorrect === true && !isSelected
            ? {
                scale: [1, 1.02, 1],
              }
            : {}
      }
      transition={
        isRevealed && isSelected && isCorrect === false
          ? { duration: 0.5, ease: 'easeInOut' }
          : isRevealed && isCorrect === true && !isSelected
            ? { duration: 0.8, repeat: 2, repeatType: 'reverse' }
            : { type: 'spring', stiffness: 400, damping: 20 }
      }
    >
      {/* Option letter badge */}
      <motion.span
        className={[
          'flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center',
          'text-sm font-bold',
          getLetterStyles(),
        ].join(' ')}
        animate={
          isRevealed && isCorrect === true
            ? { rotate: [0, 10, -10, 0] }
            : {}
        }
        transition={{ duration: 0.4 }}
      >
        {icon ?? letter}
      </motion.span>

      {/* Label */}
      <span className="flex-1 text-base font-medium dark:text-white text-gray-800 leading-snug">
        {label}
      </span>

      {/* Status indicator dot */}
      {isRevealed && isCorrect === true && (
        <motion.span
          className="flex-shrink-0 w-2.5 h-2.5 rounded-full bg-emerald-500"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 500 }}
        />
      )}
      {isRevealed && isSelected && isCorrect === false && (
        <motion.span
          className="flex-shrink-0 w-2.5 h-2.5 rounded-full bg-red-500"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 500 }}
        />
      )}
    </motion.button>
  )
}
