import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  hover = false,
  ...rest
}) {
  return (
    <motion.div
      className={[
        // Dark mode glass
        'dark:bg-white/[0.08] dark:border-white/[0.15] dark:shadow-black/30',
        // Light mode glass
        'bg-white/35 border-white/50 shadow-black/[0.06]',
        // Shared styles
        'backdrop-blur-2xl border rounded-2xl shadow-xl',
        className,
      ].join(' ')}
      whileHover={
        hover
          ? {
              y: -6,
              scale: 1.015,
              boxShadow: '0 25px 50px rgba(0,0,0,0.12)',
            }
          : undefined
      }
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
