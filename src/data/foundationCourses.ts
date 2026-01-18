import { Course } from '@/types/course';

// Foundation and lower-level courses for freshman/sophomore engineering students
export const foundationCourses: Course[] = [
  // ==================== MAT 210 - Brief Calculus ====================
  {
    id: 'mat210',
    title: 'Brief Calculus',
    code: 'MAT 210',
    subject: 'math',
    description: 'Differential and integral calculus for non-engineering majors. Functions, limits, derivatives, integrals, and applications.',
    chapters: [
      {
        id: 'mat210-ch1',
        number: 1,
        title: 'Functions and Limits',
        duration: '3hr',
        topics: [
          {
            id: 'mat210-ch1-t1',
            number: '1.1',
            title: 'Review of Functions',
            lessons: [
              {
                id: 'mat210-ch1-t1-l1',
                title: 'Types of Functions',
                duration: '15 min',
                type: 'lesson',
                content: "Functions are the foundation of calculus. A function f maps each input x to exactly one output f(x).\n\n**LINEAR FUNCTIONS**\nf(x) = mx + b\n- m is the slope (rate of change)\n- b is the y-intercept\n- Graph is a straight line\n\n**POLYNOMIAL FUNCTIONS**\nf(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀\n- Degree determines shape\n- Quadratic (degree 2): parabola\n- Cubic (degree 3): S-shaped curve\n\n**EXPONENTIAL FUNCTIONS**\nf(x) = aˣ where a > 0, a ≠ 1\n- Growth when a > 1\n- Decay when 0 < a < 1\n- e ≈ 2.718 is the natural base\n\n**LOGARITHMIC FUNCTIONS**\nf(x) = logₐ(x) - inverse of exponential\n- ln(x) = logₑ(x) is the natural log\n- Domain: x > 0\n- log(ab) = log(a) + log(b)\n\n**RATIONAL FUNCTIONS**\nf(x) = p(x)/q(x) where p and q are polynomials\n- May have vertical asymptotes where q(x) = 0\n- May have horizontal asymptotes as x → ±∞",
                keyPoints: [
                  'Linear: constant rate of change',
                  'Exponential: percent rate of change',
                  'Logarithm is inverse of exponential',
                  'Domain restrictions matter for logs and rationals'
                ],
                tips: ['Remember: eˡⁿ⁽ˣ⁾ = x and ln(eˣ) = x'],
                visualExamples: [
                  {
                    title: 'Function Types',
                    mainFormula: 'f: input → output',
                    formulaBoxes: [
                      { formula: 'f(x) = mx + b', description: 'Linear: straight line', highlight: true },
                      { formula: 'f(x) = aˣ', description: 'Exponential: rapid growth/decay', highlight: false },
                      { formula: 'f(x) = ln(x)', description: 'Logarithmic: inverse of eˣ', highlight: false }
                    ],
                    explanation: 'Each function type has unique properties and applications in business and science.'
                  }
                ],
                flashcards: [
                  { id: 'mat210-fc1', front: 'What does the slope m represent in f(x) = mx + b?', back: 'The rate of change - how much y changes for each unit increase in x. If m = 3, y increases by 3 for each 1-unit increase in x.', hint: 'Rise over run' },
                  { id: 'mat210-fc2', front: 'What is the domain of f(x) = ln(x)?', back: 'x > 0 (positive real numbers only). You cannot take the logarithm of zero or negative numbers.', hint: 'What values can you plug into ln?' }
                ]
              }
            ]
          },
          {
            id: 'mat210-ch1-t2',
            number: '1.2',
            title: 'Introduction to Limits',
            lessons: [
              {
                id: 'mat210-ch1-t2-l1',
                title: 'Understanding Limits Graphically',
                duration: '12 min',
                type: 'lesson',
                content: "A limit describes what value a function approaches as the input approaches a certain value.\n\n**NOTATION**\nlim(x→a) f(x) = L\n\nThis means: as x gets closer and closer to a, f(x) gets closer and closer to L.\n\n**KEY INSIGHT**: We care about values NEAR a, not necessarily AT a.\n\nThe function doesn't need to be defined at x = a for the limit to exist.\n\n**GRAPHICAL APPROACH**\n1. Look at the graph near x = a\n2. Trace along the curve from both left and right\n3. The y-value you're approaching is the limit\n\n**ONE-SIDED LIMITS**\n- Left limit: lim(x→a⁻) f(x) - approaching from smaller values\n- Right limit: lim(x→a⁺) f(x) - approaching from larger values\n- Two-sided limit exists only if both one-sided limits are equal\n\n**WHEN LIMITS DON'T EXIST**\n1. Left and right limits differ (jump)\n2. Function oscillates wildly\n3. Function goes to ±∞ (infinite discontinuity)",
                keyPoints: [
                  'Limits describe approaching behavior, not value at the point',
                  'Left limit approaches from smaller values',
                  'Right limit approaches from larger values',
                  'Two-sided limit requires equal one-sided limits'
                ],
                visualExamples: [
                  {
                    title: 'Limit Notation',
                    mainFormula: 'lim(x→a) f(x) = L',
                    formulaBoxes: [
                      { formula: 'x → a', description: 'x approaches a (gets arbitrarily close)', highlight: true },
                      { formula: 'f(x) → L', description: 'Function value approaches L', highlight: true }
                    ],
                    annotations: [
                      { text: 'The limit can exist even if f(a) is undefined!', position: 'left', arrow: true }
                    ],
                    explanation: 'Limits are about approaching, not arriving.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat210-ch2',
        number: 2,
        title: 'Derivatives',
        duration: '4hr',
        topics: [
          {
            id: 'mat210-ch2-t1',
            number: '2.1',
            title: 'The Derivative Concept',
            lessons: [
              {
                id: 'mat210-ch2-t1-l1',
                title: 'Derivative as Rate of Change',
                duration: '14 min',
                type: 'lesson',
                content: "The derivative measures instantaneous rate of change - how fast a function is changing at a specific point.\n\n**AVERAGE RATE OF CHANGE**\nAverage rate = [f(b) - f(a)] / (b - a)\n\nThis is the slope of the secant line between two points.\n\n**INSTANTANEOUS RATE OF CHANGE (DERIVATIVE)**\nf'(x) = lim(h→0) [f(x+h) - f(x)] / h\n\nAs the two points get infinitely close, we get the slope of the tangent line.\n\n**NOTATION**\nAll mean the same thing:\n- f'(x) (prime notation)\n- df/dx (Leibniz notation)\n- dy/dx (if y = f(x))\n\n**INTERPRETATION**\n- If f(x) = position, f'(x) = velocity\n- If f(x) = cost, f'(x) = marginal cost\n- If f(x) = population, f'(x) = growth rate\n\n**GRAPHICAL MEANING**\nThe derivative at a point equals the slope of the tangent line at that point.\n- f'(x) > 0: function is increasing\n- f'(x) < 0: function is decreasing\n- f'(x) = 0: horizontal tangent (possible max/min)",
                keyPoints: [
                  'Derivative = instantaneous rate of change',
                  'Derivative = slope of tangent line',
                  'Positive derivative means increasing function',
                  'Zero derivative means horizontal tangent'
                ],
                tips: ['Think of derivative as "sensitivity" - how much does output change when input changes slightly?'],
                flashcards: [
                  { id: 'mat210-fc3', front: 'What does f\'(x) > 0 tell you about the function?', back: 'The function is increasing at that point. The graph is going uphill from left to right.', hint: 'Think about the slope' },
                  { id: 'mat210-fc4', front: 'If f(x) represents total cost, what does f\'(x) represent?', back: 'Marginal cost - the cost of producing one additional unit. The rate of change of total cost with respect to quantity.', hint: 'Rate of change of cost' }
                ]
              }
            ]
          },
          {
            id: 'mat210-ch2-t2',
            number: '2.2',
            title: 'Derivative Rules',
            lessons: [
              {
                id: 'mat210-ch2-t2-l1',
                title: 'Basic Differentiation Rules',
                duration: '16 min',
                type: 'lesson',
                content: "Memorize these rules to differentiate quickly:\n\n**POWER RULE**\nd/dx[xⁿ] = n·xⁿ⁻¹\n\nExamples:\n- d/dx[x³] = 3x²\n- d/dx[x⁻¹] = -x⁻² = -1/x²\n- d/dx[√x] = d/dx[x^(1/2)] = (1/2)x^(-1/2)\n\n**CONSTANT RULE**\nd/dx[c] = 0\n\nDerivative of any constant is zero.\n\n**CONSTANT MULTIPLE RULE**\nd/dx[c·f(x)] = c·f'(x)\n\nConstants factor out.\n\n**SUM/DIFFERENCE RULE**\nd/dx[f(x) ± g(x)] = f'(x) ± g'(x)\n\nDifferentiate term by term.\n\n**EXPONENTIAL RULES**\nd/dx[eˣ] = eˣ\nd/dx[aˣ] = aˣ · ln(a)\n\n**LOGARITHM RULES**\nd/dx[ln(x)] = 1/x\nd/dx[logₐ(x)] = 1/(x·ln(a))\n\n**EXAMPLE**\nf(x) = 3x⁴ - 2x² + 5x - 7\nf'(x) = 12x³ - 4x + 5",
                keyPoints: [
                  'Power rule: multiply by exponent, reduce exponent by 1',
                  'Derivative of eˣ is eˣ (only function that equals its derivative)',
                  'Derivative of ln(x) is 1/x',
                  'Sum rule: differentiate term by term'
                ],
                visualExamples: [
                  {
                    title: 'Power Rule',
                    mainFormula: 'd/dx[xⁿ] = n·xⁿ⁻¹',
                    formulaBoxes: [
                      { formula: 'd/dx[x³] = 3x²', description: 'Bring down 3, reduce to 2', highlight: true },
                      { formula: 'd/dx[x⁻²] = -2x⁻³', description: 'Works for negative exponents', highlight: false },
                      { formula: 'd/dx[x^(1/2)] = (1/2)x^(-1/2)', description: 'Works for fractional exponents', highlight: false }
                    ],
                    explanation: 'The power rule is the most frequently used differentiation rule.'
                  }
                ],
                flashcards: [
                  { id: 'mat210-fc5', front: 'What is d/dx[eˣ]?', back: 'eˣ. The exponential function is its own derivative - this is what makes e so special!', hint: 'It\'s unique' },
                  { id: 'mat210-fc6', front: 'What is d/dx[ln(x)]?', back: '1/x. The derivative of the natural log is the reciprocal function.', hint: 'Inverse of eˣ' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== CHM 101 - Introductory Chemistry ====================
  {
    id: 'chm101',
    title: 'Introductory Chemistry',
    code: 'CHM 101',
    subject: 'chemistry',
    description: 'Introduction to chemistry for non-science majors. Atomic structure, bonding, reactions, and everyday chemistry applications.',
    chapters: [
      {
        id: 'chm101-ch1',
        number: 1,
        title: 'Matter and Atoms',
        duration: '3hr',
        topics: [
          {
            id: 'chm101-ch1-t1',
            number: '1.1',
            title: 'Classification of Matter',
            lessons: [
              {
                id: 'chm101-ch1-t1-l1',
                title: 'Elements, Compounds, and Mixtures',
                duration: '12 min',
                type: 'lesson',
                content: "All matter can be classified into categories:\n\n**PURE SUBSTANCES**\nCannot be separated by physical means.\n\n*Elements*\n- Made of only one type of atom\n- Cannot be broken down chemically\n- Examples: oxygen (O₂), gold (Au), carbon (C)\n- Organized in the Periodic Table\n\n*Compounds*\n- Two or more elements chemically combined\n- Fixed ratio of elements\n- Properties different from component elements\n- Examples: water (H₂O), table salt (NaCl), glucose (C₆H₁₂O₆)\n\n**MIXTURES**\nCan be separated by physical means.\n\n*Homogeneous (Solutions)*\n- Uniform composition throughout\n- Cannot see separate components\n- Examples: salt water, air, alloys\n\n*Heterogeneous*\n- Non-uniform composition\n- Can see separate components\n- Examples: salad, granite, oil and water\n\n**SEPARATION TECHNIQUES**\n- Filtration: separates solids from liquids\n- Distillation: separates by boiling point\n- Chromatography: separates by different rates of movement\n- Evaporation: removes liquid, leaves dissolved solid",
                keyPoints: [
                  'Elements: one type of atom only',
                  'Compounds: chemically combined elements in fixed ratios',
                  'Mixtures can be separated physically',
                  'Homogeneous = uniform; Heterogeneous = non-uniform'
                ],
                tips: ['Remember: compounds have fixed ratios (H₂O is always 2:1), mixtures have variable composition.'],
                visualExamples: [
                  {
                    title: 'Classification of Matter',
                    mainFormula: 'Matter → Pure Substance or Mixture',
                    formulaBoxes: [
                      { formula: 'Element', description: 'One type of atom (Fe, O₂, C)', highlight: true },
                      { formula: 'Compound', description: 'Fixed ratio (H₂O, NaCl)', highlight: true },
                      { formula: 'Mixture', description: 'Variable composition', highlight: false }
                    ],
                    explanation: 'The key question: can it be separated by physical means?'
                  }
                ],
                flashcards: [
                  { id: 'chm101-fc1', front: 'What is the difference between a compound and a mixture?', back: 'A compound has elements chemically bonded in fixed ratios and can only be separated chemically. A mixture has components that can be separated physically.', hint: 'Think about separation methods' },
                  { id: 'chm101-fc2', front: 'Is air an element, compound, or mixture?', back: 'Air is a homogeneous mixture of gases (mainly nitrogen 78%, oxygen 21%, with argon, CO₂, and other gases).', hint: 'Can you separate its components?' }
                ]
              }
            ]
          },
          {
            id: 'chm101-ch1-t2',
            number: '1.2',
            title: 'Atomic Structure',
            lessons: [
              {
                id: 'chm101-ch1-t2-l1',
                title: 'Subatomic Particles',
                duration: '14 min',
                type: 'lesson',
                content: "Atoms are made of three subatomic particles:\n\n**PROTONS**\n- Location: nucleus\n- Charge: +1\n- Mass: ~1 amu\n- Determines element identity (atomic number)\n\n**NEUTRONS**\n- Location: nucleus\n- Charge: 0 (neutral)\n- Mass: ~1 amu\n- Varies → creates isotopes\n\n**ELECTRONS**\n- Location: electron cloud around nucleus\n- Charge: -1\n- Mass: ~0 amu (negligible, about 1/1836 of proton)\n- Determines chemical behavior and bonding\n\n**KEY NUMBERS**\n\nAtomic Number (Z) = number of protons\n- Defines the element\n- Neutral atom: protons = electrons\n\nMass Number (A) = protons + neutrons\n- Different mass numbers = isotopes\n- Carbon-12 vs Carbon-14\n\nAtomic Mass (on periodic table)\n- Weighted average of all isotopes\n- Based on natural abundance\n\n**ISOTOPES**\nSame element, different number of neutrons.\n- Same chemical properties\n- Different mass\n- Some are radioactive\n\nExample: Hydrogen has three isotopes:\n- Protium: 1 proton, 0 neutrons\n- Deuterium: 1 proton, 1 neutron\n- Tritium: 1 proton, 2 neutrons",
                keyPoints: [
                  'Protons determine element identity (atomic number)',
                  'Neutrons add mass, create isotopes',
                  'Electrons determine chemical properties',
                  'Isotopes: same protons, different neutrons'
                ],
                visualExamples: [
                  {
                    title: 'Subatomic Particles',
                    mainFormula: 'Atom = Nucleus (p⁺ + n⁰) + Electron Cloud (e⁻)',
                    formulaBoxes: [
                      { formula: 'Protons (p⁺)', description: '+1 charge, ~1 amu, defines element', highlight: true },
                      { formula: 'Neutrons (n⁰)', description: '0 charge, ~1 amu, creates isotopes', highlight: false },
                      { formula: 'Electrons (e⁻)', description: '-1 charge, ~0 amu, determines bonding', highlight: true }
                    ],
                    explanation: 'Most of atomic mass is in the tiny nucleus; electrons occupy most of the volume.'
                  }
                ],
                flashcards: [
                  { id: 'chm101-fc3', front: 'What determines an element\'s identity?', back: 'The number of protons (atomic number). Change the protons, change the element. Carbon always has 6 protons.', hint: 'Which particle never changes for a given element?' },
                  { id: 'chm101-fc4', front: 'What are isotopes?', back: 'Atoms of the same element with different numbers of neutrons. They have the same atomic number but different mass numbers.', hint: 'Same element, different mass' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== PHY 111 - General Physics I ====================
  {
    id: 'phy111',
    title: 'General Physics I',
    code: 'PHY 111',
    subject: 'physics',
    description: 'Introductory physics for non-majors. Mechanics, energy, waves, and thermodynamics with minimal calculus.',
    chapters: [
      {
        id: 'phy111-ch1',
        number: 1,
        title: 'Motion and Forces',
        duration: '4hr',
        topics: [
          {
            id: 'phy111-ch1-t1',
            number: '1.1',
            title: 'Describing Motion',
            lessons: [
              {
                id: 'phy111-ch1-t1-l1',
                title: 'Position, Velocity, and Acceleration',
                duration: '15 min',
                type: 'lesson',
                content: "Motion is described using three related quantities:\n\n**POSITION (x)**\n- Location relative to a reference point\n- Units: meters (m)\n- Can be positive or negative depending on direction\n\n**DISPLACEMENT (Δx)**\nΔx = x_final - x_initial\n- Change in position\n- Vector: has magnitude and direction\n- Different from distance (total path traveled)\n\n**VELOCITY (v)**\nAverage velocity: v_avg = Δx / Δt\n- Rate of change of position\n- Units: m/s\n- Vector quantity (has direction)\n- Speed is magnitude of velocity\n\n**ACCELERATION (a)**\na = Δv / Δt\n- Rate of change of velocity\n- Units: m/s²\n- Positive: speeding up (in positive direction)\n- Negative: slowing down or speeding up in negative direction\n\n**KEY RELATIONSHIPS**\nFor constant acceleration:\n- v = v₀ + at\n- x = x₀ + v₀t + ½at²\n- v² = v₀² + 2aΔx\n\n**FREE FALL**\nObjects near Earth's surface:\n- a = g ≈ 9.8 m/s² downward\n- All objects fall at the same rate (ignoring air resistance)\n- Galileo's famous experiment",
                keyPoints: [
                  'Displacement = change in position (vector)',
                  'Velocity = rate of change of position',
                  'Acceleration = rate of change of velocity',
                  'Free fall: a = 9.8 m/s² downward'
                ],
                tips: ['Remember the kinematic equations only work for CONSTANT acceleration!'],
                video: {
                  url: 'https://www.youtube.com/watch?v=ZM8ECpBuQYE',
                  embedType: 'youtube',
                  description: 'Kinematics - Motion in One Dimension'
                },
                visualExamples: [
                  {
                    title: 'Kinematic Equations',
                    mainFormula: 'Motion with Constant Acceleration',
                    formulaBoxes: [
                      { formula: 'v = v₀ + at', description: 'Final velocity', highlight: true },
                      { formula: 'x = x₀ + v₀t + ½at²', description: 'Position', highlight: true },
                      { formula: 'v² = v₀² + 2aΔx', description: 'No time variable', highlight: false }
                    ],
                    explanation: 'These three equations can solve any constant-acceleration problem.'
                  }
                ],
                flashcards: [
                  { id: 'phy111-fc1', front: 'What is the acceleration due to gravity near Earth\'s surface?', back: 'g ≈ 9.8 m/s² (often rounded to 10 m/s² for calculations). Always directed downward.', hint: 'About 10 m/s²' },
                  { id: 'phy111-fc2', front: 'What is the difference between speed and velocity?', back: 'Speed is a scalar (magnitude only). Velocity is a vector (magnitude AND direction). A car going 60 mph is speed; 60 mph north is velocity.', hint: 'One has direction' }
                ]
              }
            ]
          },
          {
            id: 'phy111-ch1-t2',
            number: '1.2',
            title: 'Newton\'s Laws',
            lessons: [
              {
                id: 'phy111-ch1-t2-l1',
                title: 'The Three Laws of Motion',
                duration: '18 min',
                type: 'lesson',
                content: "Newton's three laws form the foundation of classical mechanics:\n\n**FIRST LAW (Inertia)**\nAn object at rest stays at rest, and an object in motion stays in motion with constant velocity, unless acted upon by a net external force.\n\n- Inertia: resistance to change in motion\n- Mass measures inertia\n- Requires zero net force for constant velocity\n\n**SECOND LAW (F = ma)**\nΣF = ma\n\nThe acceleration of an object is directly proportional to the net force and inversely proportional to mass.\n\n- More force → more acceleration\n- More mass → less acceleration\n- Direction of acceleration = direction of net force\n- Units: 1 Newton = 1 kg·m/s²\n\n**THIRD LAW (Action-Reaction)**\nFor every action, there is an equal and opposite reaction.\n\n- Forces come in pairs\n- Act on DIFFERENT objects\n- Same magnitude, opposite direction\n\nExamples:\n- You push wall → wall pushes you\n- Earth pulls you down → you pull Earth up\n- Rocket pushes exhaust down → exhaust pushes rocket up\n\n**IMPORTANT FORCES**\n- Weight: W = mg (gravitational force)\n- Normal force: perpendicular to surface\n- Friction: opposes motion, f = μN\n- Tension: force in a rope/string",
                keyPoints: [
                  '1st Law: no net force = no acceleration',
                  '2nd Law: F = ma, acceleration in direction of net force',
                  '3rd Law: forces come in equal, opposite pairs on different objects',
                  'Weight = mg, always downward'
                ],
                visualExamples: [
                  {
                    title: 'Newton\'s Second Law',
                    mainFormula: 'ΣF = ma',
                    formulaBoxes: [
                      { formula: 'F_net = ma', description: 'Net force causes acceleration', highlight: true },
                      { formula: 'a = F/m', description: 'More force or less mass = more acceleration', highlight: false },
                      { formula: 'W = mg', description: 'Weight is gravitational force', highlight: true }
                    ],
                    explanation: 'This is the most important equation in mechanics!'
                  }
                ],
                flashcards: [
                  { id: 'phy111-fc3', front: 'If you push against a wall and the wall doesn\'t move, what is the net force?', back: 'Zero! The wall pushes back on you with equal force (Newton\'s 3rd Law), so the net force on the wall is zero. That\'s why it doesn\'t accelerate.', hint: 'Think about Newton\'s 1st Law' },
                  { id: 'phy111-fc4', front: 'A 10 kg object has a net force of 20 N. What is its acceleration?', back: 'a = F/m = 20 N / 10 kg = 2 m/s²', hint: 'Use F = ma' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== CSE 100 - Principles of Programming ====================
  {
    id: 'cse100',
    title: 'Principles of Programming with C++',
    code: 'CSE 100',
    subject: 'cse',
    description: 'Introduction to computer programming for engineering students using C++. Problem solving, variables, control structures, functions, and arrays.',
    chapters: [
      {
        id: 'cse100-ch1',
        number: 1,
        title: 'Introduction to Programming',
        duration: '3hr',
        topics: [
          {
            id: 'cse100-ch1-t1',
            number: '1.1',
            title: 'What is Programming?',
            lessons: [
              {
                id: 'cse100-ch1-t1-l1',
                title: 'Computers and Programs',
                duration: '12 min',
                type: 'lesson',
                content: "Programming is the process of creating instructions for computers to follow.\n\n**WHAT IS A COMPUTER?**\nA machine that:\n- Takes input (keyboard, mouse, files)\n- Processes data according to instructions\n- Produces output (screen, files, actions)\n- Stores data for later use\n\n**WHAT IS A PROGRAM?**\nA set of step-by-step instructions that tells the computer exactly what to do.\n\n- Computers are literal: they do exactly what you say\n- Computers are fast but not smart\n- Programs must account for all possibilities\n\n**PROGRAMMING LANGUAGES**\n- Computers understand binary (0s and 1s)\n- Humans write in high-level languages (C++, Python, Java)\n- Compilers translate human code to machine code\n\n**THE PROGRAMMING PROCESS**\n1. Understand the problem\n2. Design a solution (algorithm)\n3. Write the code\n4. Compile (translate to machine code)\n5. Test and debug\n6. Repeat until correct\n\n**WHY C++?**\n- Powerful and fast\n- Used in games, systems, embedded devices\n- Teaches fundamental concepts\n- Foundation for other languages",
                keyPoints: [
                  'Programs are step-by-step instructions',
                  'Computers execute exactly what you write',
                  'High-level code is compiled to machine code',
                  'Programming = problem solving + coding'
                ],
                tips: ['The hard part of programming is thinking, not typing. Spend more time planning than coding!'],
                visualExamples: [
                  {
                    title: 'Programming Process',
                    mainFormula: 'Problem → Algorithm → Code → Test → Debug',
                    formulaBoxes: [
                      { formula: 'Source Code (.cpp)', description: 'Human-readable C++ file', highlight: true },
                      { formula: 'Compiler', description: 'Translates to machine code', highlight: false },
                      { formula: 'Executable', description: 'Runnable program', highlight: true }
                    ],
                    explanation: 'The compiler is the bridge between human thinking and machine execution.'
                  }
                ]
              },
              {
                id: 'cse100-ch1-t1-l2',
                title: 'Your First C++ Program',
                duration: '15 min',
                type: 'lesson',
                content: "Let's write and understand a basic C++ program:\n\n```cpp\n#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << \"Hello, World!\" << endl;\n    return 0;\n}\n```\n\n**LINE BY LINE**\n\n`#include <iostream>`\n- Preprocessor directive\n- Includes input/output library\n- Needed for cout and cin\n\n`using namespace std;`\n- Allows us to use cout instead of std::cout\n- Makes code cleaner\n\n`int main() { }`\n- Entry point of every C++ program\n- Program starts executing here\n- `int` means it returns an integer\n- Curly braces contain the code block\n\n`cout << \"Hello, World!\" << endl;`\n- cout: output stream (print to screen)\n- << : insertion operator (send data to stream)\n- \"text\" : string literal\n- endl: end line (moves to next line)\n- Semicolon ends every statement\n\n`return 0;`\n- Returns 0 to operating system\n- 0 means \"success\"\n- Non-zero indicates error",
                keyPoints: [
                  '#include brings in libraries',
                  'main() is the starting point',
                  'cout << prints output',
                  'Every statement ends with semicolon'
                ],
                flashcards: [
                  { id: 'cse100-fc1', front: 'What does #include <iostream> do?', back: 'It includes the input/output stream library, which provides cout (for output) and cin (for input) functionality.', hint: 'It\'s about input and output' },
                  { id: 'cse100-fc2', front: 'What does return 0; mean in main()?', back: 'It returns the value 0 to the operating system, indicating that the program completed successfully. Non-zero values indicate errors.', hint: 'It\'s an exit status' }
                ]
              }
            ]
          },
          {
            id: 'cse100-ch1-t2',
            number: '1.2',
            title: 'Variables and Data Types',
            lessons: [
              {
                id: 'cse100-ch1-t2-l1',
                title: 'Declaring and Using Variables',
                duration: '14 min',
                type: 'lesson',
                content: "Variables are named containers that store data in memory.\n\n**DECLARING VARIABLES**\n```cpp\ndataType variableName;\ndataType variableName = initialValue;\n```\n\n**COMMON DATA TYPES**\n\n`int` - Integer (whole numbers)\n```cpp\nint age = 20;\nint count = -5;\n```\n\n`double` - Decimal numbers\n```cpp\ndouble price = 19.99;\ndouble pi = 3.14159;\n```\n\n`char` - Single character\n```cpp\nchar grade = 'A';\nchar symbol = '+';\n```\n\n`string` - Text (needs #include <string>)\n```cpp\nstring name = \"Alice\";\nstring message = \"Hello!\";\n```\n\n`bool` - True/false\n```cpp\nbool isStudent = true;\nbool hasLicense = false;\n```\n\n**NAMING RULES**\n- Start with letter or underscore\n- Can contain letters, numbers, underscores\n- Case sensitive (age ≠ Age)\n- Cannot use reserved words (int, for, while)\n\n**BEST PRACTICES**\n- Use descriptive names (studentCount, not x)\n- Use camelCase (firstName, totalScore)\n- Initialize variables when declaring",
                keyPoints: [
                  'Variables store data in named memory locations',
                  'Must declare type before using',
                  'int: whole numbers, double: decimals',
                  'Names are case-sensitive, be descriptive'
                ],
                visualExamples: [
                  {
                    title: 'C++ Data Types',
                    mainFormula: 'type variableName = value;',
                    formulaBoxes: [
                      { formula: 'int', description: 'Whole numbers (-3, 0, 42)', highlight: true },
                      { formula: 'double', description: 'Decimals (3.14, -0.5)', highlight: true },
                      { formula: 'string', description: 'Text ("Hello")', highlight: false },
                      { formula: 'bool', description: 'true or false', highlight: false }
                    ],
                    explanation: 'Choose the right type for your data to save memory and prevent errors.'
                  }
                ],
                flashcards: [
                  { id: 'cse100-fc3', front: 'What is the difference between int and double?', back: 'int stores whole numbers (no decimal point). double stores floating-point numbers (with decimals). Use double for calculations that need precision.', hint: 'Decimal or not?' },
                  { id: 'cse100-fc4', front: 'Why should variable names be descriptive?', back: 'Descriptive names make code self-documenting and easier to understand. "studentAge" is clearer than "x" or "a".', hint: 'Readability' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse100-ch2',
        number: 2,
        title: 'Control Structures',
        duration: '4hr',
        topics: [
          {
            id: 'cse100-ch2-t1',
            number: '2.1',
            title: 'Conditionals',
            lessons: [
              {
                id: 'cse100-ch2-t1-l1',
                title: 'If-Else Statements',
                duration: '16 min',
                type: 'lesson',
                content: "Conditional statements allow programs to make decisions.\n\n**IF STATEMENT**\n```cpp\nif (condition) {\n    // code runs if condition is true\n}\n```\n\n**IF-ELSE**\n```cpp\nif (condition) {\n    // runs if true\n} else {\n    // runs if false\n}\n```\n\n**IF-ELSE IF-ELSE**\n```cpp\nif (score >= 90) {\n    grade = 'A';\n} else if (score >= 80) {\n    grade = 'B';\n} else if (score >= 70) {\n    grade = 'C';\n} else {\n    grade = 'F';\n}\n```\n\n**COMPARISON OPERATORS**\n- == equals (not =, which is assignment!)\n- != not equal\n- < less than\n- > greater than\n- <= less than or equal\n- >= greater than or equal\n\n**LOGICAL OPERATORS**\n- && AND (both must be true)\n- || OR (at least one true)\n- ! NOT (reverses true/false)\n\n**EXAMPLES**\n```cpp\nif (age >= 18 && hasID) {\n    cout << \"Can enter\" << endl;\n}\n\nif (score < 60 || absences > 10) {\n    cout << \"Failed\" << endl;\n}\n```",
                keyPoints: [
                  'if checks a condition, runs code if true',
                  'else provides alternative when condition is false',
                  '== is comparison, = is assignment (common bug!)',
                  '&& means AND, || means OR'
                ],
                flashcards: [
                  { id: 'cse100-fc5', front: 'What is the difference between = and ==?', back: '= is assignment (x = 5 assigns 5 to x). == is comparison (x == 5 checks if x equals 5). Using = when you mean == is a common bug!', hint: 'One assigns, one compares' },
                  { id: 'cse100-fc6', front: 'What does && do?', back: 'Logical AND - returns true only if BOTH conditions are true. "age >= 18 && hasLicense" is true only if both conditions are met.', hint: 'Both must be true' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== BIO 100 - The Living World ====================
  {
    id: 'bio100',
    title: 'The Living World',
    code: 'BIO 100',
    subject: 'biology',
    description: 'Introduction to biology for non-majors. Overview of living systems, evolution, ecology, and human impact on the environment.',
    chapters: [
      {
        id: 'bio100-ch1',
        number: 1,
        title: 'What is Life?',
        duration: '2hr',
        topics: [
          {
            id: 'bio100-ch1-t1',
            number: '1.1',
            title: 'Characteristics of Life',
            lessons: [
              {
                id: 'bio100-ch1-t1-l1',
                title: 'Properties of Living Things',
                duration: '12 min',
                type: 'lesson',
                content: "What distinguishes living things from non-living matter? Life exhibits these key characteristics:\n\n**1. ORGANIZATION**\nLiving things have complex organization at multiple levels:\nAtoms → Molecules → Organelles → Cells → Tissues → Organs → Organ Systems → Organisms\n\n**2. METABOLISM**\nAll living things carry out chemical reactions:\n- Anabolism: building up (synthesis)\n- Catabolism: breaking down (for energy)\n- Requires energy (usually from food or sunlight)\n\n**3. HOMEOSTASIS**\nMaintaining stable internal conditions:\n- Body temperature regulation\n- Blood sugar levels\n- pH balance\n\n**4. GROWTH AND DEVELOPMENT**\nFollowing genetic instructions to grow and mature:\n- Cell division\n- Differentiation\n- Programmed development\n\n**5. REPRODUCTION**\nProducing offspring:\n- Asexual: one parent, identical offspring\n- Sexual: two parents, genetic variation\n\n**6. RESPONSE TO ENVIRONMENT**\nReacting to stimuli:\n- Plants growing toward light\n- Animals fleeing predators\n\n**7. EVOLUTION**\nPopulations change over generations:\n- Natural selection\n- Adaptation to environment\n- Drives diversity of life",
                keyPoints: [
                  'Life has organization, metabolism, homeostasis',
                  'Living things grow, reproduce, respond to environment',
                  'Evolution is change in populations over time',
                  'All seven characteristics define life'
                ],
                tips: ['Use the mnemonic: MR. H. GORE (Metabolism, Reproduction, Homeostasis, Growth, Organization, Response, Evolution)'],
                flashcards: [
                  { id: 'bio100-fc1', front: 'What is homeostasis?', back: 'The ability of living organisms to maintain stable internal conditions despite changes in the external environment. Example: body temperature stays ~98.6°F.', hint: 'Maintaining balance' },
                  { id: 'bio100-fc2', front: 'What is the difference between anabolism and catabolism?', back: 'Anabolism builds complex molecules from simpler ones (requires energy). Catabolism breaks down complex molecules to simpler ones (releases energy).', hint: 'Building vs. breaking' }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
