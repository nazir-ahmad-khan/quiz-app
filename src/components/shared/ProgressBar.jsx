import { motion } from 'framer-motion';

const heightClasses = {
  sm: 'h-1.5',
  md: 'h-3',
  lg: 'h-5',
};

export default function ProgressBar({
  value,
  className = '',
  height = 'md',
}) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div
      className={[
        'w-full rounded-full overflow-hidden',
        'dark:bg-white/10 bg-black/10',
        heightClasses[height],
        className,
      ].join(' ')}
    >
      <motion.div
        className={[
          'h-full rounded-full',
          'bg-gradient-to-r from-primary-500 to-accent-500',
          'relative',
        ].join(' ')}
        initial={{ width: 0 }}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Glow effect */}
        <div
          className={[
            'absolute inset-0 rounded-full',
            'bg-gradient-to-r from-primary-500 to-accent-500',
            'blur-md opacity-60',
          ].join(' ')}
        />
      </motion.div>
    </div>
  );
}
