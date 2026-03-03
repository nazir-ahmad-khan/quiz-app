export const physicsQuestions = [
  // ===== EASY =====
  {
    id: 'ph-1',
    category: 'physics',
    difficulty: 'easy',
    question: 'What is the unit of electrical resistance?',
    options: ['Volt', 'Ampere', 'Ohm', 'Watt'],
    correctAnswer: 2,
    explanation:
      'The ohm (symbol: \u03A9) is the SI unit of electrical resistance, named after German physicist Georg Simon Ohm. One ohm is the resistance that produces a potential difference of one volt when a current of one ampere flows through it.',
  },
  {
    id: 'ph-2',
    category: 'physics',
    difficulty: 'easy',
    question: 'What is the speed of light in a vacuum (approximately)?',
    options: ['300,000 km/s', '150,000 km/s', '500,000 km/s', '1,000,000 km/s'],
    correctAnswer: 0,
    explanation:
      'The speed of light in a vacuum is approximately 299,792 km/s (commonly rounded to 300,000 km/s or 3 \u00D7 10\u2078 m/s). This is a fundamental constant of nature denoted by the letter c.',
  },
  {
    id: 'ph-3',
    category: 'physics',
    difficulty: 'easy',
    question: 'What force keeps the planets in orbit around the Sun?',
    options: ['Electromagnetic force', 'Nuclear force', 'Gravity', 'Friction'],
    correctAnswer: 2,
    explanation:
      'Gravity is the force that keeps planets in orbit around the Sun. As described by Newton\'s law of universal gravitation, every mass attracts every other mass with a force proportional to the product of their masses and inversely proportional to the square of the distance between them.',
  },
  {
    id: 'ph-4',
    category: 'physics',
    difficulty: 'easy',
    question: 'What is the SI unit of force?',
    options: ['Joule', 'Newton', 'Pascal', 'Watt'],
    correctAnswer: 1,
    explanation:
      'The newton (N) is the SI unit of force. One newton is the force needed to accelerate a mass of one kilogram at a rate of one meter per second squared (1 N = 1 kg\u00B7m/s\u00B2).',
  },
  {
    id: 'ph-5',
    category: 'physics',
    difficulty: 'easy',
    question: 'Which color of visible light has the longest wavelength?',
    options: ['Violet', 'Blue', 'Green', 'Red'],
    correctAnswer: 3,
    explanation:
      'Red light has the longest wavelength in the visible spectrum, ranging from about 620 to 750 nanometers. Violet has the shortest wavelength at about 380 to 450 nanometers.',
  },
  {
    id: 'ph-6',
    category: 'physics',
    difficulty: 'easy',
    question: 'What state of matter has a fixed volume but takes the shape of its container?',
    options: ['Solid', 'Liquid', 'Gas', 'Plasma'],
    correctAnswer: 1,
    explanation:
      'A liquid has a fixed volume but takes the shape of its container. This is because the molecules in a liquid are close together (giving it a definite volume) but can move past each other (allowing it to flow and take the container\'s shape).',
  },

  // ===== MEDIUM =====
  {
    id: 'ph-7',
    category: 'physics',
    difficulty: 'medium',
    question: 'What does Ohm\'s Law state?',
    options: [
      'V = IR (Voltage = Current \u00D7 Resistance)',
      'F = ma (Force = Mass \u00D7 Acceleration)',
      'E = mc\u00B2 (Energy = Mass \u00D7 Speed of light squared)',
      'P = IV (Power = Current \u00D7 Voltage)',
    ],
    correctAnswer: 0,
    explanation:
      'Ohm\'s Law states that the voltage (V) across a conductor is directly proportional to the current (I) flowing through it, with the constant of proportionality being the resistance (R). The formula is V = IR.',
  },
  {
    id: 'ph-8',
    category: 'physics',
    difficulty: 'medium',
    question: 'What is the phenomenon where light bends as it passes from one medium to another?',
    options: ['Reflection', 'Diffraction', 'Refraction', 'Polarization'],
    correctAnswer: 2,
    explanation:
      'Refraction is the bending of light as it passes from one medium to another (e.g., from air to water). This occurs because light travels at different speeds in different media, as described by Snell\'s Law.',
  },
  {
    id: 'ph-9',
    category: 'physics',
    difficulty: 'medium',
    question: 'What is the second law of thermodynamics primarily about?',
    options: [
      'Conservation of energy',
      'Entropy of an isolated system tends to increase',
      'Absolute zero is unattainable',
      'Thermal equilibrium is transitive',
    ],
    correctAnswer: 1,
    explanation:
      'The second law of thermodynamics states that the total entropy of an isolated system can only increase over time or remain constant in ideal cases. This means natural processes tend to move toward a state of greater disorder.',
  },
  {
    id: 'ph-10',
    category: 'physics',
    difficulty: 'medium',
    question: 'What particle is responsible for carrying the electromagnetic force?',
    options: ['Gluon', 'W boson', 'Photon', 'Graviton'],
    correctAnswer: 2,
    explanation:
      'The photon is the gauge boson (force carrier) of the electromagnetic force. It is a massless particle that travels at the speed of light and mediates electromagnetic interactions between charged particles.',
  },
  {
    id: 'ph-11',
    category: 'physics',
    difficulty: 'medium',
    question: 'What is the acceleration due to gravity on Earth\'s surface (approximately)?',
    options: ['8.9 m/s\u00B2', '9.8 m/s\u00B2', '10.8 m/s\u00B2', '11.2 m/s\u00B2'],
    correctAnswer: 1,
    explanation:
      'The acceleration due to gravity on Earth\'s surface is approximately 9.8 m/s\u00B2 (often rounded to 9.81 m/s\u00B2 or simplified to 10 m/s\u00B2 for calculations). This value varies slightly depending on altitude and latitude.',
  },
  {
    id: 'ph-12',
    category: 'physics',
    difficulty: 'medium',
    question: 'What is the Doppler effect?',
    options: [
      'The splitting of light into a spectrum',
      'The change in frequency of a wave relative to a moving observer',
      'The bending of waves around obstacles',
      'The interference pattern created by two wave sources',
    ],
    correctAnswer: 1,
    explanation:
      'The Doppler effect is the change in frequency or wavelength of a wave in relation to an observer moving relative to the wave source. A common example is the change in pitch of a siren as an ambulance approaches and then passes you.',
  },

  // ===== HARD =====
  {
    id: 'ph-13',
    category: 'physics',
    difficulty: 'hard',
    question: 'What is the Heisenberg Uncertainty Principle?',
    options: [
      'Energy and mass are interchangeable',
      'The position and momentum of a particle cannot both be precisely determined simultaneously',
      'All physical laws are the same in every inertial reference frame',
      'The entropy of a system approaches zero as temperature approaches absolute zero',
    ],
    correctAnswer: 1,
    explanation:
      'The Heisenberg Uncertainty Principle states that it is impossible to simultaneously know both the exact position and exact momentum of a particle with arbitrary precision. The more precisely one is known, the less precisely the other can be determined. Mathematically: \u0394x \u00B7 \u0394p \u2265 \u0127/2.',
  },
  {
    id: 'ph-14',
    category: 'physics',
    difficulty: 'hard',
    question: 'What is the phenomenon known as quantum tunneling?',
    options: [
      'Particles teleporting between quantum states',
      'Particles passing through a potential barrier that they classically could not surmount',
      'The entanglement of two distant particles',
      'The collapse of a wave function upon observation',
    ],
    correctAnswer: 1,
    explanation:
      'Quantum tunneling is a quantum mechanical phenomenon where a particle passes through a potential energy barrier that it does not have sufficient energy to overcome classically. This is possible because particles have wave-like properties, and the probability wave extends beyond the barrier.',
  },
  {
    id: 'ph-15',
    category: 'physics',
    difficulty: 'hard',
    question: 'In special relativity, what happens to the mass of an object as it approaches the speed of light?',
    options: [
      'It decreases to zero',
      'It remains constant',
      'Its relativistic mass increases without bound',
      'It oscillates between high and low values',
    ],
    correctAnswer: 2,
    explanation:
      'According to special relativity, as an object\'s velocity approaches the speed of light, its relativistic mass (resistance to acceleration) increases without bound. This is why no object with rest mass can reach the speed of light, as it would require infinite energy.',
  },
  {
    id: 'ph-16',
    category: 'physics',
    difficulty: 'hard',
    question: 'What is the Schwarzschild radius?',
    options: [
      'The maximum radius of a neutron star',
      'The radius at which the escape velocity equals the speed of light',
      'The minimum distance between two orbiting bodies',
      'The radius of the observable universe',
    ],
    correctAnswer: 1,
    explanation:
      'The Schwarzschild radius defines the event horizon of a non-rotating black hole. It is the radius at which the escape velocity equals the speed of light. For an object of mass M, the Schwarzschild radius is r = 2GM/c\u00B2, where G is the gravitational constant and c is the speed of light.',
  },
  {
    id: 'ph-17',
    category: 'physics',
    difficulty: 'hard',
    question: 'What is the Casimir effect?',
    options: [
      'The attraction between two uncharged conducting plates due to quantum vacuum fluctuations',
      'The emission of radiation by a black hole',
      'The slowing of time near a massive object',
      'The quantization of electron orbits in an atom',
    ],
    correctAnswer: 0,
    explanation:
      'The Casimir effect is a physical force arising from quantum vacuum fluctuations. When two uncharged, parallel conducting plates are placed very close together, the restricted vacuum fluctuations between them create a net inward force, pushing the plates together. It was predicted by Hendrik Casimir in 1948.',
  },
  {
    id: 'ph-18',
    category: 'physics',
    difficulty: 'hard',
    question: 'What does the cosmological constant (\u039B) represent in Einstein\'s field equations?',
    options: [
      'The rate of expansion of the universe at the Big Bang',
      'The total mass-energy content of the universe',
      'The energy density of empty space (vacuum energy), driving accelerated expansion',
      'The curvature of spacetime near a singularity',
    ],
    correctAnswer: 2,
    explanation:
      'The cosmological constant (\u039B) represents the energy density of the vacuum of space. It was originally introduced by Einstein to allow for a static universe, then discarded, and later reintroduced to explain the observed accelerating expansion of the universe, which is attributed to dark energy.',
  },
]
