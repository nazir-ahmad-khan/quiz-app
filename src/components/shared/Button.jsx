import { motion } from 'framer-motion';

const sizeClasses = {
  sm: 'px-4 py-2 text-sm rounded-lg',
  md: 'px-6 py-3 text-base rounded-xl',
  lg: 'px-8 py-4 text-lg rounded-2xl',
};

const variantClasses = {
  primary: [
    'bg-gradient-to-r from-primary-500 to-accent-500',
    'text-white font-semibold',
    'shadow-lg shadow-primary-500/25',
    'dark:shadow-primary-500/20',
  ].join(' '),
  secondary: [
    'dark:bg-white/10 bg-white/30',
    'dark:text-white text-gray-800',
    'backdrop-blur-xl',
    'border dark:border-white/20 border-white/50',
    'dark:hover:bg-white/15 hover:bg-white/50',
  ].join(' '),
  ghost: [
    'bg-transparent',
    'dark:text-white/80 text-gray-600',
    'dark:hover:bg-white/10 hover:bg-black/5',
  ].join(' '),
  danger: [
    'bg-gradient-to-r from-danger-500 to-danger-600',
    'text-white font-semibold',
    'shadow-lg shadow-danger-500/25',
  ].join(' '),
};

function Spinner({ size }) {
  const dims = size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-5 h-5' : 'w-6 h-6';

  return (
    <svg
      className={`animate-spin ${dims}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  className = '',
  ...rest
}) {
  const isDisabled = disabled || loading;

  return (
    <motion.button
      className={[
        'relative inline-flex items-center justify-center gap-2',
        'font-medium transition-colors duration-200',
        'cursor-pointer select-none',
        sizeClasses[size],
        variantClasses[variant],
        fullWidth ? 'w-full' : '',
        isDisabled ? 'opacity-50 cursor-not-allowed saturate-50' : '',
        className,
      ].join(' ')}
      whileHover={isDisabled ? undefined : { scale: 1.02 }}
      whileTap={isDisabled ? undefined : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      disabled={isDisabled}
      {...rest}
    >
      {loading && <Spinner size={size} />}
      <span className={loading ? 'opacity-80' : ''}>{children}</span>
    </motion.button>
  );
}
