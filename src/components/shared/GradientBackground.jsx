import { motion } from 'framer-motion';

const darkOrbSets = {
  default: [
    {
      className: 'w-[600px] h-[600px] bg-indigo-600/30',
      initial: { x: '-10%', y: '-10%' },
      animate: { x: ['-10%', '15%', '-5%', '-10%'], y: ['-10%', '10%', '20%', '-10%'] },
      duration: 20,
    },
    {
      className: 'w-[500px] h-[500px] bg-pink-600/25',
      initial: { x: '60%', y: '50%' },
      animate: { x: ['60%', '45%', '70%', '60%'], y: ['50%', '30%', '60%', '50%'] },
      duration: 25,
    },
    {
      className: 'w-[450px] h-[450px] bg-violet-700/30',
      initial: { x: '30%', y: '70%' },
      animate: { x: ['30%', '50%', '20%', '30%'], y: ['70%', '80%', '55%', '70%'] },
      duration: 22,
    },
  ],
  quiz: [
    {
      className: 'w-[600px] h-[600px] bg-indigo-700/35',
      initial: { x: '-5%', y: '-15%' },
      animate: { x: ['-5%', '10%', '-10%', '-5%'], y: ['-15%', '5%', '-5%', '-15%'] },
      duration: 24,
    },
    {
      className: 'w-[500px] h-[500px] bg-purple-800/25',
      initial: { x: '55%', y: '55%' },
      animate: { x: ['55%', '40%', '65%', '55%'], y: ['55%', '35%', '50%', '55%'] },
      duration: 28,
    },
    {
      className: 'w-[400px] h-[400px] bg-violet-900/30',
      initial: { x: '70%', y: '10%' },
      animate: { x: ['70%', '55%', '75%', '70%'], y: ['10%', '25%', '5%', '10%'] },
      duration: 26,
    },
  ],
  results: [
    {
      className: 'w-[550px] h-[550px] bg-emerald-600/25',
      initial: { x: '-10%', y: '-10%' },
      animate: { x: ['-10%', '10%', '-5%', '-10%'], y: ['-10%', '15%', '5%', '-10%'] },
      duration: 22,
    },
    {
      className: 'w-[480px] h-[480px] bg-indigo-700/30',
      initial: { x: '60%', y: '40%' },
      animate: { x: ['60%', '45%', '70%', '60%'], y: ['40%', '55%', '35%', '40%'] },
      duration: 26,
    },
    {
      className: 'w-[400px] h-[400px] bg-pink-600/20',
      initial: { x: '25%', y: '75%' },
      animate: { x: ['25%', '40%', '15%', '25%'], y: ['75%', '60%', '80%', '75%'] },
      duration: 24,
    },
  ],
};

const lightOrbSets = {
  default: [
    {
      className: 'w-[600px] h-[600px] bg-indigo-400/50',
      initial: { x: '-10%', y: '-15%' },
      animate: { x: ['-10%', '15%', '-5%', '-10%'], y: ['-15%', '10%', '20%', '-15%'] },
      duration: 20,
    },
    {
      className: 'w-[500px] h-[500px] bg-pink-400/40',
      initial: { x: '55%', y: '45%' },
      animate: { x: ['55%', '40%', '65%', '55%'], y: ['45%', '25%', '55%', '45%'] },
      duration: 25,
    },
    {
      className: 'w-[450px] h-[450px] bg-violet-400/35',
      initial: { x: '25%', y: '65%' },
      animate: { x: ['25%', '45%', '15%', '25%'], y: ['65%', '75%', '50%', '65%'] },
      duration: 22,
    },
  ],
  quiz: [
    {
      className: 'w-[600px] h-[600px] bg-blue-400/45',
      initial: { x: '-5%', y: '-15%' },
      animate: { x: ['-5%', '10%', '-10%', '-5%'], y: ['-15%', '5%', '-5%', '-15%'] },
      duration: 24,
    },
    {
      className: 'w-[500px] h-[500px] bg-purple-400/35',
      initial: { x: '55%', y: '55%' },
      animate: { x: ['55%', '40%', '65%', '55%'], y: ['55%', '35%', '50%', '55%'] },
      duration: 28,
    },
    {
      className: 'w-[400px] h-[400px] bg-cyan-400/30',
      initial: { x: '70%', y: '10%' },
      animate: { x: ['70%', '55%', '75%', '70%'], y: ['10%', '25%', '5%', '10%'] },
      duration: 26,
    },
  ],
  results: [
    {
      className: 'w-[550px] h-[550px] bg-emerald-400/40',
      initial: { x: '-10%', y: '-10%' },
      animate: { x: ['-10%', '10%', '-5%', '-10%'], y: ['-10%', '15%', '5%', '-10%'] },
      duration: 22,
    },
    {
      className: 'w-[480px] h-[480px] bg-blue-400/35',
      initial: { x: '60%', y: '40%' },
      animate: { x: ['60%', '45%', '70%', '60%'], y: ['40%', '55%', '35%', '40%'] },
      duration: 26,
    },
    {
      className: 'w-[400px] h-[400px] bg-pink-400/30',
      initial: { x: '25%', y: '75%' },
      animate: { x: ['25%', '40%', '15%', '25%'], y: ['75%', '60%', '80%', '75%'] },
      duration: 24,
    },
  ],
};

const baseGradients = {
  default: {
    dark: 'from-slate-950 via-indigo-950 to-purple-950',
    light: 'from-indigo-100 via-purple-50 to-pink-100',
  },
  quiz: {
    dark: 'from-gray-950 via-purple-950 to-indigo-950',
    light: 'from-sky-100 via-blue-50 to-violet-100',
  },
  results: {
    dark: 'from-slate-950 via-emerald-950 to-indigo-950',
    light: 'from-emerald-100 via-blue-50 to-pink-100',
  },
};

export default function GradientBackground({ variant = 'default' }) {
  const { dark, light } = baseGradients[variant];
  const darkOrbs = darkOrbSets[variant];
  const lightOrbs = lightOrbSets[variant];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient - dark mode */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${dark} dark:opacity-100 opacity-0 transition-opacity duration-500`}
      />
      {/* Base gradient - light mode */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${light} dark:opacity-0 opacity-100 transition-opacity duration-500`}
      />

      {/* Dark mode orbs */}
      {darkOrbs.map((orb, i) => (
        <motion.div
          key={`dark-${i}`}
          className={`absolute rounded-full blur-3xl ${orb.className} dark:opacity-100 opacity-0 will-change-transform`}
          initial={{ x: orb.initial.x, y: orb.initial.y }}
          animate={{ x: orb.animate.x, y: orb.animate.y }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            repeatType: 'loop',
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Light mode orbs */}
      {lightOrbs.map((orb, i) => (
        <motion.div
          key={`light-${i}`}
          className={`absolute rounded-full blur-3xl ${orb.className} dark:opacity-0 opacity-100 will-change-transform`}
          initial={{ x: orb.initial.x, y: orb.initial.y }}
          animate={{ x: orb.animate.x, y: orb.animate.y }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            repeatType: 'loop',
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
