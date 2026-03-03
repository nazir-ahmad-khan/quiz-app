import { generalKnowledgeQuestions } from './general-knowledge.js'
import { physicsQuestions } from './physics.js'
import { computerScienceQuestions } from './computer-science.js'
import { mathematicsQuestions } from './mathematics.js'
import { historyQuestions } from './history.js'
import { geographyQuestions } from './geography.js'

/**
 * Returns all questions from every category combined into a single array.
 * @returns {any[]}
 */
export function getAllQuestions() {
  return [
    ...generalKnowledgeQuestions,
    ...physicsQuestions,
    ...computerScienceQuestions,
    ...mathematicsQuestions,
    ...historyQuestions,
    ...geographyQuestions,
  ]
}

/**
 * Shuffles an array in place using the Fisher-Yates algorithm
 * and returns the shuffled array.
 * @template T
 * @param {T[]} array
 * @returns {T[]}
 */
function shuffle(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

/**
 * Filters questions by category and difficulty, shuffles the result,
 * and returns up to `count` questions.
 * @param {string} category
 * @param {string} difficulty
 * @param {number} count
 * @returns {any[]}
 */
export function getQuestions(category, difficulty, count) {
  const all = getAllQuestions()

  const filtered = all.filter(
    (q) => q.category === category && q.difficulty === difficulty
  )

  const shuffled = shuffle(filtered)

  return shuffled.slice(0, count)
}

/**
 * Array of CategoryInfo objects describing each quiz category.
 * @type {any[]}
 */
export const categories = [
  {
    id: 'general-knowledge',
    name: 'General Knowledge',
    icon: '🧠',
    description: 'Test your knowledge across a wide range of topics',
    gradient: 'from-purple-500 to-indigo-600',
    questionCount: generalKnowledgeQuestions.length,
  },
  {
    id: 'physics',
    name: 'Physics',
    icon: '⚛️',
    description: 'Explore the fundamental laws of the universe',
    gradient: 'from-blue-500 to-cyan-600',
    questionCount: physicsQuestions.length,
  },
  {
    id: 'computer-science',
    name: 'Computer Science',
    icon: '💻',
    description: 'Challenge yourself with programming and CS concepts',
    gradient: 'from-green-500 to-emerald-600',
    questionCount: computerScienceQuestions.length,
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    icon: '📐',
    description: 'Put your math skills to the ultimate test',
    gradient: 'from-orange-500 to-amber-600',
    questionCount: mathematicsQuestions.length,
  },
  {
    id: 'history',
    name: 'History',
    icon: '📜',
    description: 'Journey through the events that shaped our world',
    gradient: 'from-red-500 to-rose-600',
    questionCount: historyQuestions.length,
  },
  {
    id: 'geography',
    name: 'Geography',
    icon: '🌍',
    description: 'Discover the wonders of our planet',
    gradient: 'from-teal-500 to-sky-600',
    questionCount: geographyQuestions.length,
  },
]
