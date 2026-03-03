export const computerScienceQuestions = [
  // ===== EASY =====
  {
    id: 'cs-1',
    category: 'computer-science',
    difficulty: 'easy',
    question: 'What does "HTML" stand for?',
    options: [
      'Hyper Text Markup Language',
      'High Tech Modern Language',
      'Hyper Transfer Markup Language',
      'Home Tool Markup Language',
    ],
    correctAnswer: 0,
    explanation:
      'HTML stands for HyperText Markup Language. It is the standard markup language for creating web pages and web applications, first developed by Tim Berners-Lee in 1993.',
  },
  {
    id: 'cs-2',
    category: 'computer-science',
    difficulty: 'easy',
    question: 'What does "CPU" stand for?',
    options: [
      'Central Processing Unit',
      'Computer Personal Unit',
      'Central Program Utility',
      'Computer Processing Unit',
    ],
    correctAnswer: 0,
    explanation:
      'CPU stands for Central Processing Unit. It is the primary component of a computer that performs most of the processing, executing instructions from programs by performing arithmetic, logic, and input/output operations.',
  },
  {
    id: 'cs-3',
    category: 'computer-science',
    difficulty: 'easy',
    question: 'In binary, what decimal number does "1010" represent?',
    options: ['8', '10', '12', '14'],
    correctAnswer: 1,
    explanation:
      'In binary, 1010 equals 10 in decimal. The calculation is: (1\u00D72\u00B3) + (0\u00D72\u00B2) + (1\u00D72\u00B9) + (0\u00D72\u2070) = 8 + 0 + 2 + 0 = 10.',
  },
  {
    id: 'cs-4',
    category: 'computer-science',
    difficulty: 'easy',
    question: 'What does "URL" stand for?',
    options: [
      'Universal Resource Locator',
      'Uniform Resource Locator',
      'Unified Reference Link',
      'Universal Reference Locator',
    ],
    correctAnswer: 1,
    explanation:
      'URL stands for Uniform Resource Locator. It is a reference (address) to a resource on the Internet, specifying its location on a computer network and the mechanism for retrieving it.',
  },
  {
    id: 'cs-5',
    category: 'computer-science',
    difficulty: 'easy',
    question: 'Which of these is NOT a programming language?',
    options: ['Python', 'Java', 'HTML', 'C++'],
    correctAnswer: 2,
    explanation:
      'HTML (HyperText Markup Language) is a markup language, not a programming language. It is used to structure content on web pages but cannot perform logic, loops, or calculations on its own like Python, Java, or C++ can.',
  },
  {
    id: 'cs-6',
    category: 'computer-science',
    difficulty: 'easy',
    question: 'How many bits are in a byte?',
    options: ['4', '8', '16', '32'],
    correctAnswer: 1,
    explanation:
      'A byte consists of 8 bits. A bit is the smallest unit of data in computing (0 or 1), and a byte can represent 256 different values (2\u2078 = 256), such as a single character in ASCII encoding.',
  },

  // ===== MEDIUM =====
  {
    id: 'cs-7',
    category: 'computer-science',
    difficulty: 'medium',
    question: 'What is the time complexity of binary search on a sorted array?',
    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
    correctAnswer: 2,
    explanation:
      'Binary search has a time complexity of O(log n) because it divides the search space in half with each comparison. For an array of n elements, the maximum number of comparisons is log\u2082(n).',
  },
  {
    id: 'cs-8',
    category: 'computer-science',
    difficulty: 'medium',
    question: 'What data structure uses FIFO (First In, First Out) ordering?',
    options: ['Stack', 'Queue', 'Binary Tree', 'Hash Table'],
    correctAnswer: 1,
    explanation:
      'A queue uses FIFO ordering, where the first element added is the first one removed. This is analogous to a real-world queue (line) of people. In contrast, a stack uses LIFO (Last In, First Out) ordering.',
  },
  {
    id: 'cs-9',
    category: 'computer-science',
    difficulty: 'medium',
    question: 'What does "SQL" stand for?',
    options: [
      'Structured Query Language',
      'Simple Query Language',
      'Standard Query Logic',
      'Sequential Query Language',
    ],
    correctAnswer: 0,
    explanation:
      'SQL stands for Structured Query Language. It is a domain-specific language used for managing and manipulating relational databases, originally developed at IBM in the early 1970s.',
  },
  {
    id: 'cs-10',
    category: 'computer-science',
    difficulty: 'medium',
    question: 'What is the purpose of DNS in networking?',
    options: [
      'Encrypting data during transmission',
      'Translating domain names to IP addresses',
      'Assigning IP addresses to devices',
      'Routing packets between networks',
    ],
    correctAnswer: 1,
    explanation:
      'DNS (Domain Name System) translates human-readable domain names (like www.example.com) into IP addresses (like 93.184.216.34) that computers use to identify each other on the network. It functions like a phone book for the Internet.',
  },
  {
    id: 'cs-11',
    category: 'computer-science',
    difficulty: 'medium',
    question: 'What is a "race condition" in concurrent programming?',
    options: [
      'When a program runs faster than expected',
      'When two processes compete to finish first',
      'When the outcome depends on the non-deterministic ordering of operations',
      'When CPU cores compete for memory access',
    ],
    correctAnswer: 2,
    explanation:
      'A race condition occurs when the behavior of a program depends on the relative timing or ordering of events, such as two threads accessing shared data simultaneously. The outcome becomes non-deterministic and can lead to bugs that are difficult to reproduce.',
  },
  {
    id: 'cs-12',
    category: 'computer-science',
    difficulty: 'medium',
    question: 'What does the "git" version control command "git merge" do?',
    options: [
      'Creates a new branch from the current branch',
      'Combines changes from one branch into another',
      'Deletes a branch after it has been pushed',
      'Reverts the repository to a previous commit',
    ],
    correctAnswer: 1,
    explanation:
      'The "git merge" command integrates changes from one branch into another. It takes the contents of a source branch and combines them with the target branch, creating a new merge commit that ties together the histories of both branches.',
  },

  // ===== HARD =====
  {
    id: 'cs-13',
    category: 'computer-science',
    difficulty: 'hard',
    question: 'What is the worst-case time complexity of quicksort?',
    options: ['O(n)', 'O(n log n)', 'O(n\u00B2)', 'O(2\u207F)'],
    correctAnswer: 2,
    explanation:
      'The worst-case time complexity of quicksort is O(n\u00B2), which occurs when the pivot chosen is consistently the smallest or largest element (e.g., on an already sorted array with naive pivot selection). However, its average-case complexity is O(n log n), making it efficient in practice.',
  },
  {
    id: 'cs-14',
    category: 'computer-science',
    difficulty: 'hard',
    question: 'What problem does the CAP theorem address in distributed systems?',
    options: [
      'Capacity, Availability, and Performance trade-offs',
      'Consistency, Availability, and Partition tolerance trade-offs',
      'Concurrency, Atomicity, and Persistence trade-offs',
      'Caching, Authentication, and Protocol trade-offs',
    ],
    correctAnswer: 1,
    explanation:
      'The CAP theorem (Brewer\'s theorem) states that a distributed data store can only guarantee two of the following three properties simultaneously: Consistency (every read receives the most recent write), Availability (every request receives a response), and Partition tolerance (the system continues to operate despite network partitions).',
  },
  {
    id: 'cs-15',
    category: 'computer-science',
    difficulty: 'hard',
    question: 'What is a "closure" in programming?',
    options: [
      'A function that terminates the program',
      'A function that has access to variables from its outer (enclosing) scope even after that scope has finished executing',
      'A class that cannot be inherited',
      'A loop that closes when a condition is met',
    ],
    correctAnswer: 1,
    explanation:
      'A closure is a function that captures and retains access to variables from its lexical scope (the scope in which it was defined), even when the function is executed outside that scope. Closures are fundamental in languages like JavaScript, Python, and Swift.',
  },
  {
    id: 'cs-16',
    category: 'computer-science',
    difficulty: 'hard',
    question: 'What is the halting problem?',
    options: [
      'Determining the maximum runtime of an algorithm',
      'Determining whether an arbitrary program will finish running or continue forever',
      'Finding the optimal stopping point in a search algorithm',
      'Preventing infinite loops in production code',
    ],
    correctAnswer: 1,
    explanation:
      'The halting problem, proven undecidable by Alan Turing in 1936, asks whether there exists a general algorithm that can determine, for any arbitrary program and input, whether that program will eventually halt (finish) or run forever. Turing proved that no such algorithm can exist.',
  },
  {
    id: 'cs-17',
    category: 'computer-science',
    difficulty: 'hard',
    question: 'What is the difference between a process and a thread?',
    options: [
      'There is no difference; they are the same thing',
      'A process is a program in execution with its own memory space; a thread is a lightweight unit of execution within a process sharing its memory',
      'A thread is heavier than a process and uses more resources',
      'A process runs in user mode while a thread runs in kernel mode',
    ],
    correctAnswer: 1,
    explanation:
      'A process is an independent program in execution with its own memory space, file descriptors, and system resources. A thread is a unit of execution within a process that shares the process\'s memory and resources but has its own stack and program counter, making threads lighter-weight and faster to create and switch between.',
  },
  {
    id: 'cs-18',
    category: 'computer-science',
    difficulty: 'hard',
    question: 'What is the purpose of a Bloom filter?',
    options: [
      'Sorting data in linear time',
      'Compressing data without loss',
      'Testing whether an element is a member of a set with possible false positives but no false negatives',
      'Filtering noise from signal data',
    ],
    correctAnswer: 2,
    explanation:
      'A Bloom filter is a space-efficient probabilistic data structure that tests whether an element is a member of a set. It can return false positives (saying an element is present when it is not) but never false negatives (if it says an element is absent, it is definitely absent). It is widely used in databases, caches, and network applications.',
  },
]
