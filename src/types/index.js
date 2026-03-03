/**
 * @typedef {'general-knowledge' | 'physics' | 'computer-science' | 'mathematics' | 'history' | 'geography'} Category
 * @typedef {'easy' | 'medium' | 'hard'} Difficulty
 */

/**
 * @typedef {Object} Question
 * @property {string} id
 * @property {Category} category
 * @property {Difficulty} difficulty
 * @property {string} question
 * @property {string[]} options
 * @property {number} correctAnswer
 * @property {string} explanation
 */

/**
 * @typedef {Object} CategoryInfo
 * @property {Category} id
 * @property {string} name
 * @property {string} icon
 * @property {string} description
 * @property {string} gradient
 * @property {number} questionCount
 */

/**
 * @typedef {Object} QuizSession
 * @property {Category} category
 * @property {Difficulty} difficulty
 * @property {Question[]} questions
 * @property {number} currentIndex
 * @property {(number | null)[]} answers
 * @property {number} startTime
 * @property {number} timePerQuestion
 * @property {boolean} isRevealed
 */

/**
 * @typedef {Object} LeaderboardEntry
 * @property {string} id
 * @property {string} playerName
 * @property {Category} category
 * @property {Difficulty} difficulty
 * @property {number} score
 * @property {number} totalQuestions
 * @property {number} percentage
 * @property {string} date
 */

/**
 * @typedef {Object} QuizSettings
 * @property {Category} category
 * @property {Difficulty} difficulty
 * @property {number} questionCount
 * @property {number} timePerQuestion
 */

// Export empty object for compatibility
export {}
