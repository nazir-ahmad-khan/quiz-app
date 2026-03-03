import { motion } from 'framer-motion';

export default function Timer({ timeLeft, totalTime, className = '' }) {
  const percentage = totalTime > 0 ? timeLeft / totalTime : 0;
  const isUrgent = timeLeft <= 5;

  // SVG circle math
  const size = 80;
  const strokeWidth = 5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - percentage);

  // Color based on remaining percentage
  const getColor = () => {
    if (percentage > 0.5) return '#22c55e'; // green
    if (percentage > 0.25) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  };

  const getTrackColor = () => {
    return 'rgba(255,255,255,0.1)';
  };

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center ${className}`}
      animate={
        isUrgent
          ? { scale: [1, 1.08, 1], opacity: [1, 0.8, 1] }
          : { scale: 1, opacity: 1 }
      }
      transition={
        isUrgent
          ? { duration: 0.6, repeat: Infinity, repeatType: 'loop' }
          : { duration: 0.3 }
      }
    >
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
          stroke={getTrackColor()}
          strokeWidth={strokeWidth}
          className="dark:stroke-white/10 stroke-black/10"
        />
        {/* Animated progress arc */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={getColor()}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: 0 }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{ filter: `drop-shadow(0 0 6px ${getColor()})` }}
        />
      </svg>

      {/* Center text */}
      <span
        className={[
          'absolute text-xl font-bold tabular-nums',
          isUrgent
            ? 'text-danger-400'
            : 'dark:text-white text-gray-800',
        ].join(' ')}
      >
        {Math.max(0, Math.ceil(timeLeft))}
      </span>
    </motion.div>
  );
}
