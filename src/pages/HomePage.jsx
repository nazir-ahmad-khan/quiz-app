import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import GradientBackground from '../components/shared/GradientBackground'
import Button from '../components/shared/Button'
import HeroSection from '../components/home/HeroSection'
import CategoryCard from '../components/home/CategoryCard'
import { categories } from '../data/questions'

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <>
      <GradientBackground variant="default" />

      <div className="min-h-screen relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          {/* Hero */}
          <HeroSection />

          {/* Section heading */}
          <motion.div
            className="flex items-center justify-between mb-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="text-xl sm:text-2xl font-bold dark:text-white text-gray-900">
              Choose a Category
            </h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/leaderboard')}
            >
              {'\uD83C\uDFC6'} Leaderboard
            </Button>
          </motion.div>

          {/* Category grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {categories.map((category, index) => (
              <CategoryCard
                key={category.id}
                category={category}
                delay={0.5 + index * 0.1}
                onClick={() => navigate(`/setup/${category.id}`)}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
