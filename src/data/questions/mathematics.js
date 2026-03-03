export const mathematicsQuestions = [
  // ===== EASY =====
  {
    id: 'ma-1',
    category: 'mathematics',
    difficulty: 'easy',
    question: 'What is the value of pi (\u03C0) rounded to two decimal places?',
    options: ['3.12', '3.14', '3.16', '3.18'],
    correctAnswer: 1,
    explanation:
      'Pi (\u03C0) is approximately 3.14159265... When rounded to two decimal places, it becomes 3.14. Pi represents the ratio of a circle\'s circumference to its diameter.',
  },
  {
    id: 'ma-2',
    category: 'mathematics',
    difficulty: 'easy',
    question: 'What is the square root of 144?',
    options: ['10', '11', '12', '14'],
    correctAnswer: 2,
    explanation:
      'The square root of 144 is 12, because 12 \u00D7 12 = 144. The number 144 is a perfect square and is also known as a dozen dozens (a gross).',
  },
  {
    id: 'ma-3',
    category: 'mathematics',
    difficulty: 'easy',
    question: 'What is 15% of 200?',
    options: ['25', '30', '35', '40'],
    correctAnswer: 1,
    explanation:
      '15% of 200 is calculated as (15/100) \u00D7 200 = 30. You can also think of it as 10% of 200 (= 20) plus 5% of 200 (= 10), which equals 30.',
  },
  {
    id: 'ma-4',
    category: 'mathematics',
    difficulty: 'easy',
    question: 'What is the next prime number after 7?',
    options: ['8', '9', '10', '11'],
    correctAnswer: 3,
    explanation:
      'The next prime number after 7 is 11. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The numbers 8 (2\u00D74), 9 (3\u00D73), and 10 (2\u00D75) are all composite.',
  },
  {
    id: 'ma-5',
    category: 'mathematics',
    difficulty: 'easy',
    question: 'How many sides does a hexagon have?',
    options: ['5', '6', '7', '8'],
    correctAnswer: 1,
    explanation:
      'A hexagon has 6 sides. The prefix "hexa-" comes from the Greek word for six. Regular hexagons are found in nature, such as in honeycombs and the basalt columns of Giant\'s Causeway.',
  },
  {
    id: 'ma-6',
    category: 'mathematics',
    difficulty: 'easy',
    question: 'What is the result of 7! (7 factorial)?',
    options: ['720', '2,520', '5,040', '40,320'],
    correctAnswer: 2,
    explanation:
      '7! (7 factorial) = 7 \u00D7 6 \u00D7 5 \u00D7 4 \u00D7 3 \u00D7 2 \u00D7 1 = 5,040. Factorials are used extensively in combinatorics, probability, and algebra.',
  },

  // ===== MEDIUM =====
  {
    id: 'ma-7',
    category: 'mathematics',
    difficulty: 'medium',
    question: 'What is the sum of the interior angles of a pentagon?',
    options: ['360\u00B0', '450\u00B0', '540\u00B0', '720\u00B0'],
    correctAnswer: 2,
    explanation:
      'The sum of interior angles of a polygon with n sides is (n - 2) \u00D7 180\u00B0. For a pentagon (n = 5): (5 - 2) \u00D7 180\u00B0 = 3 \u00D7 180\u00B0 = 540\u00B0.',
  },
  {
    id: 'ma-8',
    category: 'mathematics',
    difficulty: 'medium',
    question: 'What is the derivative of x\u00B3 with respect to x?',
    options: ['x\u00B2', '2x\u00B2', '3x\u00B2', '3x\u00B3'],
    correctAnswer: 2,
    explanation:
      'Using the power rule of differentiation, the derivative of x\u207F is nx\u207F\u207B\u00B9. Therefore, the derivative of x\u00B3 is 3x\u00B2. The power rule is one of the most fundamental rules in calculus.',
  },
  {
    id: 'ma-9',
    category: 'mathematics',
    difficulty: 'medium',
    question: 'What is the value of log\u2081\u2080(1000)?',
    options: ['2', '3', '4', '10'],
    correctAnswer: 1,
    explanation:
      'log\u2081\u2080(1000) = 3 because 10\u00B3 = 1000. The logarithm base 10 of a number asks "to what power must 10 be raised to produce this number?" Since 10 \u00D7 10 \u00D7 10 = 1000, the answer is 3.',
  },
  {
    id: 'ma-10',
    category: 'mathematics',
    difficulty: 'medium',
    question: 'In the Fibonacci sequence (1, 1, 2, 3, 5, 8, 13, ...), what is the 10th term?',
    options: ['34', '55', '89', '144'],
    correctAnswer: 1,
    explanation:
      'The Fibonacci sequence where each number is the sum of the two preceding ones: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55. The 10th term is 55. This sequence appears frequently in nature, art, and mathematics.',
  },
  {
    id: 'ma-11',
    category: 'mathematics',
    difficulty: 'medium',
    question: 'What is the formula for the area of a circle?',
    options: ['2\u03C0r', '\u03C0r\u00B2', '\u03C0d', '2\u03C0r\u00B2'],
    correctAnswer: 1,
    explanation:
      'The area of a circle is \u03C0r\u00B2, where r is the radius. This formula was first rigorously proved by Archimedes using the method of exhaustion. The formula 2\u03C0r gives the circumference, not the area.',
  },
  {
    id: 'ma-12',
    category: 'mathematics',
    difficulty: 'medium',
    question: 'What is the solution to the equation 2x + 5 = 17?',
    options: ['x = 4', 'x = 5', 'x = 6', 'x = 7'],
    correctAnswer: 2,
    explanation:
      'To solve 2x + 5 = 17: subtract 5 from both sides to get 2x = 12, then divide both sides by 2 to get x = 6. Verification: 2(6) + 5 = 12 + 5 = 17.',
  },

  // ===== HARD =====
  {
    id: 'ma-13',
    category: 'mathematics',
    difficulty: 'hard',
    question: 'What is Euler\'s identity?',
    options: [
      'e^(i\u03C0) + 1 = 0',
      'e^(i\u03C0) - 1 = 0',
      'e^(\u03C0i) = 1',
      'e^(2\u03C0i) + 1 = 0',
    ],
    correctAnswer: 0,
    explanation:
      'Euler\'s identity is e^(i\u03C0) + 1 = 0, often considered the most beautiful equation in mathematics. It connects five fundamental constants: e (Euler\'s number), i (imaginary unit), \u03C0 (pi), 1 (multiplicative identity), and 0 (additive identity).',
  },
  {
    id: 'ma-14',
    category: 'mathematics',
    difficulty: 'hard',
    question: 'What is the integral of 1/x dx?',
    options: ['x\u00B2/2 + C', 'ln|x| + C', '1/x\u00B2 + C', '-1/x\u00B2 + C'],
    correctAnswer: 1,
    explanation:
      'The integral of 1/x dx is ln|x| + C (the natural logarithm of the absolute value of x, plus a constant of integration). This is because the derivative of ln|x| is 1/x, and the power rule for integration does not apply when the exponent is -1.',
  },
  {
    id: 'ma-15',
    category: 'mathematics',
    difficulty: 'hard',
    question: 'What does the Fundamental Theorem of Calculus establish?',
    options: [
      'The relationship between prime numbers and their distribution',
      'The connection between differentiation and integration',
      'The impossibility of trisecting an angle with compass and straightedge',
      'The relationship between a function and its Taylor series',
    ],
    correctAnswer: 1,
    explanation:
      'The Fundamental Theorem of Calculus establishes the connection between differentiation and integration, showing they are inverse operations. It has two parts: the first states that integration can be reversed by differentiation, and the second provides a method for evaluating definite integrals using antiderivatives.',
  },
  {
    id: 'ma-16',
    category: 'mathematics',
    difficulty: 'hard',
    question: 'What is the Riemann Hypothesis concerned with?',
    options: [
      'The distribution of prime numbers and the zeros of the Riemann zeta function',
      'The convergence of infinite series',
      'The solvability of polynomial equations of degree 5 or higher',
      'The classification of finite simple groups',
    ],
    correctAnswer: 0,
    explanation:
      'The Riemann Hypothesis, proposed by Bernhard Riemann in 1859, conjectures that all non-trivial zeros of the Riemann zeta function have a real part equal to 1/2. It is one of the most important unsolved problems in mathematics and is one of the seven Millennium Prize Problems.',
  },
  {
    id: 'ma-17',
    category: 'mathematics',
    difficulty: 'hard',
    question: 'What is the determinant of a 2\u00D72 matrix [[a, b], [c, d]]?',
    options: ['ad + bc', 'ad - bc', 'ac - bd', 'ab - cd'],
    correctAnswer: 1,
    explanation:
      'The determinant of a 2\u00D72 matrix [[a, b], [c, d]] is ad - bc. The determinant tells us about the scaling factor of the linear transformation represented by the matrix and whether the transformation preserves or reverses orientation. If the determinant is zero, the matrix is singular (non-invertible).',
  },
  {
    id: 'ma-18',
    category: 'mathematics',
    difficulty: 'hard',
    question: 'What is G\u00F6del\'s First Incompleteness Theorem about?',
    options: [
      'Every mathematical statement can be proven true or false',
      'Any sufficiently powerful consistent formal system contains true statements that cannot be proven within the system',
      'Mathematics is inherently inconsistent',
      'All axiom systems are equivalent',
    ],
    correctAnswer: 1,
    explanation:
      'G\u00F6del\'s First Incompleteness Theorem (1931) states that in any consistent formal system capable of expressing basic arithmetic, there exist statements that are true but cannot be proven within the system. This groundbreaking result showed that mathematics cannot be both complete and consistent.',
  },
]
