import { Course } from '@/types/course';

// Advanced Mathematics courses for ASU Engineering
export const mathCourses: Course[] = [
  // ==================== MAT 275 - Differential Equations ====================
  {
    id: 'mat275',
    title: 'Differential Equations',
    code: 'MAT 275',
    subject: 'math',
    description: 'First-order equations, linear equations, systems of equations, Laplace transforms, applications to engineering',
    chapters: [
      {
        id: 'mat275-ch1',
        number: 1,
        title: 'First-Order Differential Equations',
        duration: '5hr',
        topics: [
          {
            id: 'mat275-ch1-t1',
            number: '1.1',
            title: 'Introduction and Basic Concepts',
            lessons: [
              {
                id: 'mat275-ch1-t1-l1',
                title: 'What is a Differential Equation?',
                duration: '15 min',
                type: 'lesson',
                content: "A differential equation is an equation involving an unknown function and one or more of its derivatives. These equations model virtually every physical system in engineering.\n\n**CLASSIFICATION**\n\n**By Type:**\n• Ordinary Differential Equation (ODE): One independent variable\n  Example: dy/dx + 2y = x (y depends only on x)\n• Partial Differential Equation (PDE): Multiple independent variables\n  Example: ∂u/∂t = k·∂²u/∂x² (heat equation)\n\n**By Order:**\nThe order is the highest derivative that appears.\n• First-order: dy/dx = f(x,y)\n• Second-order: d²y/dx² + y = 0\n• nth-order: involves dⁿy/dxⁿ\n\n**By Linearity:**\nLinear: y and its derivatives appear to power 1, no products of y and y'\n• Linear: y'' + p(x)y' + q(x)y = g(x)\n• Nonlinear: y'' + y² = 0 or y·y' = x\n\n**SOLUTIONS**\n• General Solution: Contains arbitrary constants (n constants for nth-order)\n• Particular Solution: Specific values assigned to constants\n• Initial Value Problem (IVP): DE + initial conditions that determine a unique particular solution\n\n**VERIFICATION**\nTo verify a solution: substitute it into the DE and check if it satisfies the equation.\n\nExample: Verify y = Ce^(2x) solves y' = 2y\ny' = 2Ce^(2x) = 2y ✓\n\n**WHY ENGINEERS NEED THIS**\nDifferential equations model:\n• Circuit behavior (RLC circuits)\n• Mechanical vibrations (spring-mass-damper)\n• Heat transfer (temperature distribution)\n• Population dynamics (growth/decay)\n• Control systems (feedback loops)",
                keyPoints: [
                  'ODE: one independent variable; PDE: multiple',
                  'Order = highest derivative present',
                  'Linear: y and derivatives to power 1 only',
                  'General solution has n arbitrary constants for nth-order'
                ],
                tips: ['Always verify your solution by substituting back into the original DE.'],
                video: {
                  url: 'https://www.youtube.com/watch?v=p_di4Zn4wz4',
                  embedType: 'youtube',
                  description: 'Introduction to Differential Equations'
                },
                visualExamples: [
                  {
                    title: 'DE Classification',
                    mainFormula: 'aₙ(x)y⁽ⁿ⁾ + ... + a₁(x)y\' + a₀(x)y = g(x)',
                    formulaBoxes: [
                      { formula: 'Order = n', description: 'Highest derivative is y⁽ⁿ⁾', highlight: true },
                      { formula: 'Linear', description: 'Coefficients depend only on x', highlight: true },
                      { formula: 'Homogeneous: g(x) = 0', description: 'Right side is zero', highlight: false },
                      { formula: 'Non-homogeneous: g(x) ≠ 0', description: 'Has forcing function', highlight: false }
                    ],
                    explanation: 'The structure of the DE determines which solving method to use.'
                  }
                ],
                flashcards: [
                  { id: 'mat275-fc1', front: 'What is the order of a differential equation?', back: 'The order is the highest derivative that appears in the equation. For example, y\'\' + 3y\' + 2y = 0 is second-order because y\'\' (second derivative) is the highest derivative.', hint: 'Look at the primes or the d²y/dx² notation' },
                  { id: 'mat275-fc2', front: 'What makes a DE linear?', back: 'A DE is linear if: (1) y and all its derivatives appear only to the first power, (2) there are no products of y with any of its derivatives, and (3) the coefficients depend only on the independent variable x, not on y.', hint: 'No y², no y·y\', etc.' },
                  { id: 'mat275-fc3', front: 'How many arbitrary constants in the general solution of an nth-order ODE?', back: 'An nth-order ODE has n arbitrary constants in its general solution. You need n initial or boundary conditions to determine a unique particular solution.', hint: 'Order = number of integrations needed' }
                ]
              },
              {
                id: 'mat275-ch1-t1-l2',
                title: 'Direction Fields and Solution Behavior',
                duration: '12 min',
                type: 'lesson',
                content: "Direction fields (slope fields) visualize solutions to first-order DEs without solving them analytically.\n\n**CONCEPT**\nFor y' = f(x,y), at each point (x,y), the derivative y' gives the slope of the solution curve passing through that point.\n\nBy plotting small line segments with slope f(x,y) at many points, we see the pattern of all possible solutions.\n\n**CREATING A DIRECTION FIELD**\n1. Choose a grid of points (x,y)\n2. At each point, compute slope m = f(x,y)\n3. Draw a short line segment with slope m\n4. Solution curves follow these slopes\n\n**READING DIRECTION FIELDS**\n• Solution curves are tangent to slope segments at every point\n• Isoclines: curves where slope is constant (f(x,y) = c)\n• Equilibrium solutions: horizontal lines where f(x,y) = 0\n\n**EQUILIBRIUM SOLUTIONS**\nWhen y' = 0, the solution is constant: y = c (horizontal line).\nSet f(x,y) = 0 and solve for y to find equilibria.\n\n**STABILITY**\n• Stable equilibrium: nearby solutions converge to it\n• Unstable equilibrium: nearby solutions diverge from it\n• Semi-stable: converges from one side, diverges from other\n\n**EXAMPLE**\ny' = y(2 - y)\nEquilibria: y = 0, y = 2\n• y = 0: unstable (solutions move away)\n• y = 2: stable (solutions converge)\n\nThis is logistic growth with carrying capacity K = 2.",
                keyPoints: [
                  'Direction field shows slopes y\' = f(x,y) at each point',
                  'Solutions follow tangent to slope segments',
                  'Equilibria occur where f(x,y) = 0',
                  'Stable: solutions converge; Unstable: solutions diverge'
                ]
              }
            ]
          },
          {
            id: 'mat275-ch1-t2',
            number: '1.2',
            title: 'Separable Equations',
            lessons: [
              {
                id: 'mat275-ch1-t2-l1',
                title: 'Solving Separable Equations',
                duration: '18 min',
                type: 'lesson',
                content: "A separable equation can be written so all y terms are on one side and all x terms on the other.\n\n**STANDARD FORM**\ndy/dx = g(x)h(y)\n\n**SOLUTION METHOD**\n1. Separate variables: dy/h(y) = g(x)dx\n2. Integrate both sides: ∫(1/h(y))dy = ∫g(x)dx\n3. Solve for y (if possible)\n4. Apply initial conditions\n\n**EXAMPLE 1: Exponential Growth/Decay**\ndy/dt = ky, y(0) = y₀\n\nSeparate: dy/y = k dt\nIntegrate: ln|y| = kt + C\nSolve: y = Ae^(kt) where A = e^C\nApply IC: y₀ = A·e^0, so A = y₀\nSolution: y = y₀e^(kt)\n\n• k > 0: exponential growth\n• k < 0: exponential decay\n\n**EXAMPLE 2: Logistic Equation**\ndy/dt = ry(1 - y/K)\n\nThis models population with carrying capacity K.\nUsing partial fractions:\ny = K/(1 + Ce^(-rt))\n\n**EXAMPLE 3: Newton's Cooling**\ndT/dt = -k(T - Tₐ)\n\nSeparate: dT/(T - Tₐ) = -k dt\nSolve: T = Tₐ + (T₀ - Tₐ)e^(-kt)\n\n**COMMON MISTAKE**\nDon't forget to include the constant of integration on only ONE side (combining constants).\n\n**IMPLICIT SOLUTIONS**\nSometimes you cannot solve explicitly for y. Leave in implicit form:\nF(y) = G(x) + C",
                keyPoints: [
                  'Separable: dy/dx = g(x)h(y)',
                  'Separate, integrate both sides, solve for y',
                  'Exponential: y = y₀e^(kt)',
                  'Add constant on one side only'
                ],
                tips: ['Check if the equation is separable before trying other methods—it\'s often the simplest approach.'],
                visualExamples: [
                  {
                    title: 'Separable Equation Method',
                    mainFormula: 'dy/dx = g(x)h(y)',
                    formulaBoxes: [
                      { formula: 'Step 1: dy/h(y) = g(x)dx', description: 'Separate variables', highlight: true },
                      { formula: 'Step 2: ∫dy/h(y) = ∫g(x)dx', description: 'Integrate both sides', highlight: true },
                      { formula: 'Step 3: Solve for y', description: 'May be implicit', highlight: false },
                      { formula: 'Step 4: Apply IC', description: 'Find particular solution', highlight: false }
                    ],
                    explanation: 'Each step separates the problem into manageable integrals.'
                  }
                ],
                practiceQuestions: [
                  { 
                    id: 'mat275-pq1', 
                    question: 'Solve the IVP: dy/dx = xy², y(0) = 1', 
                    options: ['y = 1/(1 - x²/2)', 'y = e^(x²/2)', 'y = 1 + x²/2', 'y = x²/2'],
                    correctAnswer: 0,
                    explanation: 'Separate: dy/y² = x dx. Integrate: -1/y = x²/2 + C. So y = -1/(x²/2 + C) = 2/(C\' - x²). With y(0) = 1: 1 = 2/C\', so C\' = 2. Thus y = 2/(2 - x²) = 1/(1 - x²/2).',
                    topic: 'Separable Equations'
                  },
                  {
                    id: 'mat275-pq2',
                    question: 'A radioactive substance decays at a rate proportional to its mass, with half-life 10 years. If the initial mass is 100g, what is the mass after 30 years?',
                    options: ['12.5g', '25g', '33.3g', '50g'],
                    correctAnswer: 0,
                    explanation: 'dm/dt = -km, so m = m₀e^(-kt). Half-life: 100/2 = 100e^(-10k), so k = ln(2)/10. After 30 years: m = 100e^(-30k) = 100e^(-3ln2) = 100/8 = 12.5g. Or simply: 3 half-lives means 100 → 50 → 25 → 12.5g.',
                    topic: 'Exponential Decay'
                  }
                ]
              }
            ]
          },
          {
            id: 'mat275-ch1-t3',
            number: '1.3',
            title: 'Linear First-Order Equations',
            lessons: [
              {
                id: 'mat275-ch1-t3-l1',
                title: 'Integrating Factor Method',
                duration: '20 min',
                type: 'lesson',
                content: "A first-order linear ODE has the standard form:\n\ny' + P(x)y = Q(x)\n\n**THE INTEGRATING FACTOR**\nMultiply both sides by μ(x) = e^(∫P(x)dx)\n\nThis makes the left side the derivative of a product:\nμy' + μPy = d/dx[μy]\n\n**SOLUTION FORMULA**\ny = (1/μ(x))[∫μ(x)Q(x)dx + C]\n\n**STEP-BY-STEP PROCEDURE**\n1. Put equation in standard form: y' + P(x)y = Q(x)\n2. Identify P(x)\n3. Compute integrating factor: μ = e^(∫P dx)\n4. Multiply entire equation by μ\n5. Left side becomes d/dx[μy]\n6. Integrate both sides\n7. Solve for y\n8. Apply initial conditions\n\n**EXAMPLE**\ny' + 2y = e^x, y(0) = 1\n\n1. Standard form: P(x) = 2, Q(x) = e^x\n2. μ = e^(∫2dx) = e^(2x)\n3. Multiply: e^(2x)y' + 2e^(2x)y = e^(3x)\n4. Left side: d/dx[e^(2x)y] = e^(3x)\n5. Integrate: e^(2x)y = e^(3x)/3 + C\n6. Solve: y = e^x/3 + Ce^(-2x)\n7. Apply IC: 1 = 1/3 + C, so C = 2/3\n8. Solution: y = (e^x + 2e^(-2x))/3\n\n**IMPORTANT CASES**\n• P(x) = k (constant): μ = e^(kx)\n• P(x) = n/x: μ = x^n\n\n**WHY IT WORKS**\nThe product rule: d/dx[μy] = μy' + μ'y = μy' + μPy (since μ' = μP)",
                keyPoints: [
                  'Standard form: y\' + P(x)y = Q(x)',
                  'Integrating factor: μ = e^(∫P dx)',
                  'Multiply by μ makes left side d/dx[μy]',
                  'Solution: y = (1/μ)∫μQ dx + C/μ'
                ],
                visualExamples: [
                  {
                    title: 'Integrating Factor Method',
                    mainFormula: 'y\' + P(x)y = Q(x)',
                    formulaBoxes: [
                      { formula: 'μ(x) = e^(∫P(x)dx)', description: 'Integrating factor', highlight: true },
                      { formula: 'd/dx[μy] = μQ', description: 'After multiplying by μ', highlight: true },
                      { formula: 'y = (1/μ)[∫μQ dx + C]', description: 'General solution', highlight: false }
                    ],
                    annotations: [
                      { text: 'The integrating factor μ makes the left side a perfect derivative', position: 'left', arrow: true }
                    ],
                    explanation: 'The key insight is that multiplying by μ lets us use the product rule in reverse.'
                  }
                ],
                flashcards: [
                  { id: 'mat275-if-fc1', front: 'What is the integrating factor for y\' + P(x)y = Q(x)?', back: 'μ(x) = e^(∫P(x)dx). This multiplies both sides to make the left side become d/dx[μ·y], which can then be integrated directly.', hint: 'Exponential of the integral of P(x)' },
                  { id: 'mat275-if-fc2', front: 'Why does the integrating factor method work?', back: 'Multiplying by μ = e^(∫P dx) makes the left side equal to d/dx[μy] because μ\' = μP. This turns the DE into d/dx[μy] = μQ, which can be integrated directly.', hint: 'Product rule in reverse' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat275-ch2',
        number: 2,
        title: 'Second-Order Linear Equations',
        duration: '6hr',
        topics: [
          {
            id: 'mat275-ch2-t1',
            number: '2.1',
            title: 'Homogeneous Equations with Constant Coefficients',
            lessons: [
              {
                id: 'mat275-ch2-t1-l1',
                title: 'The Characteristic Equation',
                duration: '22 min',
                type: 'lesson',
                content: "For homogeneous linear ODEs with constant coefficients:\n\nay'' + by' + cy = 0\n\n**THE CHARACTERISTIC EQUATION**\nSubstitute y = e^(rx) to get:\nar² + br + c = 0\n\n**THREE CASES**\n\n**Case 1: Two distinct real roots (b² - 4ac > 0)**\nRoots: r₁ ≠ r₂, both real\nGeneral solution: y = C₁e^(r₁x) + C₂e^(r₂x)\n\n**Case 2: Repeated real root (b² - 4ac = 0)**\nRoot: r = -b/(2a) (double root)\nGeneral solution: y = C₁e^(rx) + C₂xe^(rx) = (C₁ + C₂x)e^(rx)\n\n**Case 3: Complex conjugate roots (b² - 4ac < 0)**\nRoots: r = α ± βi where α = -b/(2a), β = √(4ac - b²)/(2a)\nGeneral solution: y = e^(αx)[C₁cos(βx) + C₂sin(βx)]\n\n**EXAMPLE: Distinct Real Roots**\ny'' - 5y' + 6y = 0\nCharacteristic: r² - 5r + 6 = (r-2)(r-3) = 0\nRoots: r = 2, 3\nSolution: y = C₁e^(2x) + C₂e^(3x)\n\n**EXAMPLE: Repeated Root**\ny'' - 4y' + 4y = 0\nCharacteristic: r² - 4r + 4 = (r-2)² = 0\nRoot: r = 2 (repeated)\nSolution: y = (C₁ + C₂x)e^(2x)\n\n**EXAMPLE: Complex Roots**\ny'' + 4y = 0\nCharacteristic: r² + 4 = 0, r = ±2i\nα = 0, β = 2\nSolution: y = C₁cos(2x) + C₂sin(2x)\n\nThis represents simple harmonic motion!",
                keyPoints: [
                  'Substitute y = e^(rx) to get characteristic equation ar² + br + c = 0',
                  'Distinct real: y = C₁e^(r₁x) + C₂e^(r₂x)',
                  'Repeated: y = (C₁ + C₂x)e^(rx)',
                  'Complex α±βi: y = e^(αx)[C₁cos(βx) + C₂sin(βx)]'
                ],
                tips: ['The discriminant b² - 4ac determines which case applies—compute it first!'],
                visualExamples: [
                  {
                    title: 'Three Cases of Characteristic Roots',
                    mainFormula: 'ar² + br + c = 0',
                    formulaBoxes: [
                      { formula: 'D = b² - 4ac > 0', description: 'Two real roots: exponential solutions', highlight: true },
                      { formula: 'D = b² - 4ac = 0', description: 'Repeated root: multiply second term by x', highlight: true },
                      { formula: 'D = b² - 4ac < 0', description: 'Complex roots: oscillatory solutions', highlight: true }
                    ],
                    explanation: 'The discriminant tells you which formula to use for the general solution.'
                  }
                ],
                flashcards: [
                  { id: 'mat275-ce-fc1', front: 'What is the general solution when the characteristic equation has complex roots α ± βi?', back: 'y = e^(αx)[C₁cos(βx) + C₂sin(βx)]. The real part α determines exponential growth/decay, while β determines the oscillation frequency.', hint: 'Euler\'s formula combines e^(iβx) with sines and cosines' },
                  { id: 'mat275-ce-fc2', front: 'Why do we multiply by x for repeated roots?', back: 'Because e^(rx) and e^(rx) are the same function, we need a second linearly independent solution. Multiplying by x gives xe^(rx), which is independent of e^(rx). This comes from the reduction of order method.', hint: 'We need two linearly independent solutions' }
                ]
              },
              {
                id: 'mat275-ch2-t1-l2',
                title: 'Applications: Vibrations and Circuits',
                duration: '25 min',
                type: 'lesson',
                content: "Second-order constant-coefficient DEs model many physical systems.\n\n**MECHANICAL VIBRATIONS**\nSpring-mass-damper system:\nmy'' + cy' + ky = F(t)\n\n• m = mass\n• c = damping coefficient\n• k = spring constant\n• F(t) = external force\n\nFor free vibrations (F = 0), the characteristic equation:\nmr² + cr + k = 0\n\n**Undamped (c = 0):** y'' + ω²y = 0 where ω = √(k/m)\nSolution: y = Acos(ωt - φ)\nSimple harmonic motion with natural frequency ω₀ = √(k/m)\n\n**Underdamped (c² < 4mk):** Complex roots\ny = e^(-ct/2m)[C₁cos(ωdt) + C₂sin(ωdt)]\nwhere ωd = √(4mk - c²)/(2m) is damped frequency\nOscillations decay exponentially\n\n**Critically Damped (c² = 4mk):** Repeated root\ny = (C₁ + C₂t)e^(-ct/2m)\nFastest return to equilibrium without oscillation\n\n**Overdamped (c² > 4mk):** Two real roots\ny = C₁e^(r₁t) + C₂e^(r₂t)\nSlow return to equilibrium, no oscillation\n\n**RLC CIRCUITS**\nLI'' + RI' + (1/C)I = E'(t) for current I\nOr: LQ'' + RQ' + (1/C)Q = E(t) for charge Q\n\n• L = inductance (analogous to mass)\n• R = resistance (analogous to damping)\n• 1/C = elastance (analogous to spring constant)\n\nSame three cases: underdamped (oscillating), critically damped, overdamped.",
                keyPoints: [
                  'Spring-mass: my\'\' + cy\' + ky = F(t)',
                  'RLC circuit: LQ\'\' + RQ\' + Q/C = E(t)',
                  'Underdamped: decaying oscillations',
                  'Critically damped: fastest non-oscillatory return'
                ]
              }
            ]
          },
          {
            id: 'mat275-ch2-t2',
            number: '2.2',
            title: 'Non-Homogeneous Equations',
            lessons: [
              {
                id: 'mat275-ch2-t2-l1',
                title: 'Method of Undetermined Coefficients',
                duration: '24 min',
                type: 'lesson',
                content: "For ay'' + by' + cy = g(x), the general solution is:\n\ny = yc + yp\n\nwhere yc is the complementary (homogeneous) solution and yp is a particular solution.\n\n**UNDETERMINED COEFFICIENTS**\nWorks when g(x) is a polynomial, exponential, sine, cosine, or products thereof.\n\n**GUESSING yp:**\n\n| g(x) | Guess for yp |\n|------|-------------|\n| Pn(x) (polynomial deg n) | Anxⁿ + An-1xⁿ⁻¹ + ... + A₀ |\n| e^(αx) | Ae^(αx) |\n| cos(βx) or sin(βx) | Acos(βx) + Bsin(βx) |\n| e^(αx)Pn(x) | e^(αx)(Anxⁿ + ... + A₀) |\n| e^(αx)cos(βx) | e^(αx)[Acos(βx) + Bsin(βx)] |\n\n**MODIFICATION RULE**\nIf any term in your guess is also in yc, multiply the guess by x. Repeat if still duplicated.\n\n**EXAMPLE**\ny'' - 3y' + 2y = e^(2x)\n\n1. Homogeneous: r² - 3r + 2 = 0, r = 1, 2\n   yc = C₁e^x + C₂e^(2x)\n\n2. Guess yp = Ae^(2x)? No—e^(2x) is in yc!\n   Modify: yp = Axe^(2x)\n\n3. Substitute:\n   yp' = Ae^(2x) + 2Axe^(2x)\n   yp'' = 4Ae^(2x) + 4Axe^(2x)\n\n4. 4Ae^(2x) + 4Axe^(2x) - 3Ae^(2x) - 6Axe^(2x) + 2Axe^(2x) = e^(2x)\n   Ae^(2x) = e^(2x)\n   A = 1\n\n5. yp = xe^(2x)\n   y = C₁e^x + C₂e^(2x) + xe^(2x)",
                keyPoints: [
                  'y = yc + yp (complementary + particular)',
                  'Guess yp based on form of g(x)',
                  'Modify by multiplying by x if guess duplicates yc',
                  'Substitute guess into DE to find coefficients'
                ],
                visualExamples: [
                  {
                    title: 'Undetermined Coefficients - Guess Table',
                    mainFormula: 'ay\'\' + by\' + cy = g(x)',
                    formulaBoxes: [
                      { formula: 'g = e^(αx) → yp = Ae^(αx)', description: 'Exponential forcing', highlight: true },
                      { formula: 'g = sin(βx) → yp = Acos(βx) + Bsin(βx)', description: 'Must include both!', highlight: true },
                      { formula: 'g = xⁿ → yp = Anxⁿ + ... + A₀', description: 'Include all lower powers', highlight: false }
                    ],
                    annotations: [
                      { text: 'Multiply by x if guess duplicates yc', position: 'left', arrow: true }
                    ],
                    explanation: 'The guess must be general enough to match g(x) after differentiation.'
                  }
                ]
              },
              {
                id: 'mat275-ch2-t2-l2',
                title: 'Variation of Parameters',
                duration: '20 min',
                type: 'lesson',
                content: "Variation of parameters works for ANY forcing function g(x), not just the special forms undetermined coefficients handles.\n\n**THE METHOD**\nGiven y'' + P(x)y' + Q(x)y = g(x) with homogeneous solutions y₁ and y₂:\n\nyp = u₁y₁ + u₂y₂\n\nwhere:\nu₁' = -y₂g/W\nu₂' = y₁g/W\n\nW = y₁y₂' - y₁'y₂ (Wronskian)\n\n**FORMULA VERSION**\nyp = -y₁∫(y₂g/W)dx + y₂∫(y₁g/W)dx\n\n**STEP-BY-STEP**\n1. Find yc = C₁y₁ + C₂y₂\n2. Compute Wronskian W = |y₁  y₂ |\n                          |y₁' y₂'|\n3. Find u₁ = ∫(-y₂g/W)dx\n4. Find u₂ = ∫(y₁g/W)dx\n5. yp = u₁y₁ + u₂y₂\n\n**EXAMPLE**\ny'' + y = sec(x)\n\n1. Homogeneous: r² + 1 = 0, r = ±i\n   y₁ = cos(x), y₂ = sin(x)\n\n2. W = cos(x)·cos(x) - (-sin(x))·sin(x) = cos²x + sin²x = 1\n\n3. u₁' = -sin(x)·sec(x)/1 = -tan(x)\n   u₁ = ∫-tan(x)dx = ln|cos(x)|\n\n4. u₂' = cos(x)·sec(x)/1 = 1\n   u₂ = x\n\n5. yp = cos(x)·ln|cos(x)| + x·sin(x)\n\n**WHEN TO USE**\n• Undetermined coefficients fails (e.g., g = tan(x), sec(x), ln(x))\n• Variable coefficients P(x), Q(x)\n• Always works, but integrals may be hard",
                keyPoints: [
                  'Works for any g(x), not just special forms',
                  'yp = u₁y₁ + u₂y₂ with u₁\', u₂\' from Wronskian',
                  'W = y₁y₂\' - y₁\'y₂',
                  'More general but may have harder integrals'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat275-ch3',
        number: 3,
        title: 'Laplace Transforms',
        duration: '5hr',
        topics: [
          {
            id: 'mat275-ch3-t1',
            number: '3.1',
            title: 'The Laplace Transform',
            lessons: [
              {
                id: 'mat275-ch3-t1-l1',
                title: 'Definition and Basic Transforms',
                duration: '20 min',
                type: 'lesson',
                content: "The Laplace transform converts differential equations into algebraic equations.\n\n**DEFINITION**\nℒ{f(t)} = F(s) = ∫₀^∞ f(t)e^(-st) dt\n\n**BASIC TRANSFORMS**\n| f(t) | F(s) = ℒ{f(t)} |\n|------|------------------|\n| 1 | 1/s |\n| t | 1/s² |\n| tⁿ | n!/s^(n+1) |\n| e^(at) | 1/(s-a) |\n| sin(bt) | b/(s² + b²) |\n| cos(bt) | s/(s² + b²) |\n| e^(at)sin(bt) | b/((s-a)² + b²) |\n| e^(at)cos(bt) | (s-a)/((s-a)² + b²) |\n\n**KEY PROPERTIES**\n\n**Linearity:**\nℒ{af + bg} = aF(s) + bG(s)\n\n**Derivative Property (KEY!):**\nℒ{f'(t)} = sF(s) - f(0)\nℒ{f''(t)} = s²F(s) - sf(0) - f'(0)\n\n**Shift in s:**\nℒ{e^(at)f(t)} = F(s - a)\n\n**SOLVING ODEs WITH LAPLACE**\n1. Take Laplace transform of both sides\n2. Use derivative property to handle y', y'', etc.\n3. Solve algebraically for Y(s)\n4. Take inverse transform to get y(t)\n\n**EXAMPLE**\ny'' + 4y = 0, y(0) = 1, y'(0) = 0\n\n1. ℒ: s²Y - s(1) - 0 + 4Y = 0\n2. Y(s² + 4) = s\n3. Y = s/(s² + 4)\n4. y = ℒ⁻¹{s/(s² + 4)} = cos(2t)",
                keyPoints: [
                  'ℒ{f(t)} = ∫₀^∞ f(t)e^(-st) dt',
                  'ℒ{f\'(t)} = sF(s) - f(0)',
                  'ℒ{e^(at)f(t)} = F(s-a) (s-shift)',
                  'Converts DEs to algebraic equations'
                ],
                tips: ['Memorize the basic transforms—you\'ll use them constantly. The table is your best friend.'],
                visualExamples: [
                  {
                    title: 'Essential Laplace Transforms',
                    mainFormula: 'ℒ{f(t)} = F(s)',
                    formulaBoxes: [
                      { formula: 'ℒ{e^(at)} = 1/(s-a)', description: 'Exponential', highlight: true },
                      { formula: 'ℒ{sin(bt)} = b/(s²+b²)', description: 'Sine', highlight: true },
                      { formula: 'ℒ{cos(bt)} = s/(s²+b²)', description: 'Cosine', highlight: true },
                      { formula: 'ℒ{tⁿ} = n!/s^(n+1)', description: 'Power of t', highlight: false }
                    ],
                    explanation: 'These transforms appear in nearly every engineering application of Laplace.'
                  }
                ],
                flashcards: [
                  { id: 'mat275-lt-fc1', front: 'What is ℒ{e^(3t)}?', back: '1/(s - 3). In general, ℒ{e^(at)} = 1/(s - a). The exponential shifts the denominator.', hint: 'Use the exponential transform formula' },
                  { id: 'mat275-lt-fc2', front: 'What is ℒ{y\'(t)}?', back: 'sY(s) - y(0). The derivative becomes multiplication by s minus the initial condition. This is why Laplace is so useful for IVPs!', hint: 's times the transform minus initial value' },
                  { id: 'mat275-lt-fc3', front: 'What is ℒ{sin(5t)}?', back: '5/(s² + 25). For sin(bt), the Laplace transform is b/(s² + b²).', hint: 'b is in the numerator' }
                ]
              },
              {
                id: 'mat275-ch3-t1-l2',
                title: 'Inverse Laplace Transforms',
                duration: '18 min',
                type: 'lesson',
                content: "The inverse Laplace transform finds f(t) given F(s).\n\n**BASIC STRATEGY**\nRecognize F(s) from the transform table and read off f(t).\n\n**PARTIAL FRACTIONS**\nWhen F(s) = P(s)/Q(s) is a rational function:\n\n1. Factor Q(s)\n2. Decompose into partial fractions\n3. Invert each term\n\n**DISTINCT LINEAR FACTORS**\n(s - a₁)(s - a₂)...\n= A/(s - a₁) + B/(s - a₂) + ...\n\n**REPEATED LINEAR FACTORS**\n(s - a)²\n= A/(s - a) + B/(s - a)²\n\n**IRREDUCIBLE QUADRATIC**\ns² + bs + c (doesn't factor with real roots)\n= (As + B)/(s² + bs + c)\n\n**COMPLETING THE SQUARE**\nFor quadratics, complete the square to match transform table:\ns² + 4s + 13 = (s + 2)² + 9 = (s + 2)² + 3²\n\nThis gives e^(-2t) times sines/cosines.\n\n**EXAMPLE**\nF(s) = (3s + 5)/[(s + 1)(s + 2)]\n\nPartial fractions:\n= A/(s + 1) + B/(s + 2)\n3s + 5 = A(s + 2) + B(s + 1)\n\nSet s = -1: 2 = A(1), A = 2\nSet s = -2: -1 = B(-1), B = 1\n\nF(s) = 2/(s + 1) + 1/(s + 2)\nf(t) = 2e^(-t) + e^(-2t)\n\n**CONVOLUTION**\nℒ⁻¹{F(s)G(s)} = f * g = ∫₀^t f(τ)g(t - τ)dτ\n\nUsed when F(s)G(s) can't be easily separated.",
                keyPoints: [
                  'Use partial fractions for rational functions',
                  'Complete the square for irreducible quadratics',
                  'Match transformed terms to table entries',
                  'Convolution for products: ℒ⁻¹{FG} = f * g'
                ]
              }
            ]
          },
          {
            id: 'mat275-ch3-t2',
            number: '3.2',
            title: 'Step Functions and Discontinuous Forcing',
            lessons: [
              {
                id: 'mat275-ch3-t2-l1',
                title: 'The Heaviside Step Function',
                duration: '15 min',
                type: 'lesson',
                content: "The unit step function (Heaviside function) models sudden changes.\n\n**DEFINITION**\nu(t - a) = { 0, t < a\n           { 1, t ≥ a\n\n\"Turns on\" at t = a\n\n**LAPLACE TRANSFORM**\nℒ{u(t - a)} = e^(-as)/s\n\n**SHIFTING THEOREM (t-shift)**\nℒ{u(t - a)f(t - a)} = e^(-as)F(s)\n\nTo shift a function by a:\n1. Replace t with t - a in f\n2. Multiply by u(t - a)\n3. Laplace transform becomes e^(-as)F(s)\n\n**INVERSE**\nℒ⁻¹{e^(-as)F(s)} = u(t - a)f(t - a)\n\n**EXAMPLE: Piecewise Function**\ng(t) = { 0,     t < 2\n       { t - 2, t ≥ 2\n\nThis is (t - 2)u(t - 2)\nℒ{(t - 2)u(t - 2)} = e^(-2s)·1/s² = e^(-2s)/s²\n\n**RECTANGULAR PULSE**\nOn from t = a to t = b:\nf(t) = u(t - a) - u(t - b)\nℒ{pulse} = (e^(-as) - e^(-bs))/s\n\n**APPLICATIONS**\n• Circuits: switch closing/opening\n• Mechanical: sudden applied force\n• Control: step input response",
                keyPoints: [
                  'u(t - a) = 1 for t ≥ a, 0 for t < a',
                  'ℒ{u(t - a)} = e^(-as)/s',
                  't-shift: ℒ{u(t-a)f(t-a)} = e^(-as)F(s)',
                  'Models discontinuous inputs'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat275-ch4',
        number: 4,
        title: 'Systems of Differential Equations',
        duration: '4hr',
        topics: [
          {
            id: 'mat275-ch4-t1',
            number: '4.1',
            title: 'Linear Systems and Matrices',
            lessons: [
              {
                id: 'mat275-ch4-t1-l1',
                title: 'Solving Systems with Eigenvalues',
                duration: '25 min',
                type: 'lesson',
                content: "Many engineering problems involve coupled differential equations.\n\n**MATRIX FORM**\nx' = Ax where x is a vector and A is a constant matrix\n\n**SOLUTION METHOD**\n1. Find eigenvalues λ from det(A - λI) = 0\n2. Find eigenvectors v for each λ: (A - λI)v = 0\n3. General solution: x = c₁v₁e^(λ₁t) + c₂v₂e^(λ₂t) + ...\n\n**FOR 2×2 SYSTEMS**\nA = |a b|\n    |c d|\n\nCharacteristic equation: λ² - (a+d)λ + (ad - bc) = 0\nwhere tr(A) = a + d, det(A) = ad - bc\n\n**EIGENVALUE CASES**\n\n**Real distinct eigenvalues λ₁, λ₂:**\nx = c₁v₁e^(λ₁t) + c₂v₂e^(λ₂t)\n\n• Both negative: stable node (trajectories → origin)\n• Both positive: unstable node (trajectories → ∞)\n• Opposite signs: saddle point (unstable)\n\n**Complex eigenvalues λ = α ± βi:**\nx = e^(αt)[c₁(v₁cos(βt) - v₂sin(βt)) + c₂(v₁sin(βt) + v₂cos(βt))]\n\n• α < 0: stable spiral (decaying oscillation)\n• α > 0: unstable spiral (growing oscillation)\n• α = 0: center (periodic orbits)\n\n**Repeated eigenvalue λ:**\nx = c₁ve^(λt) + c₂(w + tv)e^(λt)\nwhere (A - λI)w = v (generalized eigenvector)\n\n**PHASE PORTRAITS**\nPlot trajectories in the x₁-x₂ plane to visualize system behavior.",
                keyPoints: [
                  'x\' = Ax solved by eigenvalue/eigenvector method',
                  'x = Σcᵢvᵢe^(λᵢt) for distinct eigenvalues',
                  'Complex λ = α ± βi gives spirals',
                  'Stability determined by sign of eigenvalue real parts'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== MAT 243 - Discrete Mathematical Structures ====================
  {
    id: 'mat243',
    title: 'Discrete Mathematical Structures',
    code: 'MAT 243',
    subject: 'math',
    description: 'Logic, sets, functions, relations, induction, combinatorics, graphs, and algorithms',
    chapters: [
      {
        id: 'mat243-ch1',
        number: 1,
        title: 'Logic and Proofs',
        duration: '4hr',
        topics: [
          {
            id: 'mat243-ch1-t1',
            number: '1.1',
            title: 'Propositional Logic',
            lessons: [
              {
                id: 'mat243-ch1-t1-l1',
                title: 'Propositions and Logical Operators',
                duration: '18 min',
                type: 'lesson',
                content: "A proposition is a statement that is either true or false, not both.\n\n**EXAMPLES**\n• \"2 + 2 = 4\" (true proposition)\n• \"The moon is made of cheese\" (false proposition)\n• \"x > 5\" (NOT a proposition—depends on x)\n• \"What time is it?\" (NOT a proposition—question)\n\n**LOGICAL OPERATORS**\n\n**Negation (¬p or ~p or p'):**\n¬p is true when p is false\n| p | ¬p |\n| T | F  |\n| F | T  |\n\n**Conjunction (p ∧ q, \"and\"):**\nTrue only when BOTH are true\n| p | q | p ∧ q |\n| T | T | T     |\n| T | F | F     |\n| F | T | F     |\n| F | F | F     |\n\n**Disjunction (p ∨ q, \"or\"):**\nTrue when AT LEAST ONE is true (inclusive or)\n| p | q | p ∨ q |\n| T | T | T     |\n| T | F | T     |\n| F | T | T     |\n| F | F | F     |\n\n**Conditional (p → q, \"if...then\"):**\nFalse only when p is true and q is false\n\"If it rains, I'll bring an umbrella\"\n| p | q | p → q |\n| T | T | T     |\n| T | F | F     |\n| F | T | T     |\n| F | F | T     |\n\n**Biconditional (p ↔ q, \"if and only if\"):**\nTrue when p and q have the same truth value\n| p | q | p ↔ q |\n| T | T | T     |\n| T | F | F     |\n| F | T | F     |\n| F | F | T     |",
                keyPoints: [
                  'Propositions are true or false statements',
                  '¬: negation, ∧: and, ∨: or',
                  'p → q: false only when p true, q false',
                  'p ↔ q: same truth values'
                ],
                flashcards: [
                  { id: 'mat243-fc1', front: 'When is p → q false?', back: 'Only when p is true and q is false. Think of it as a promise: \"If you clean your room (p), you get ice cream (q).\" The promise is broken only if you clean (p true) but don\'t get ice cream (q false).', hint: 'The promise scenario' },
                  { id: 'mat243-fc2', front: 'What is the difference between ∧ and ∨?', back: '∧ (AND) is true only when both are true. ∨ (OR) is true when at least one is true. Example: \"I\'ll wear a jacket if it\'s cold AND rainy\" vs \"...if it\'s cold OR rainy.\"', hint: 'AND is more restrictive' }
                ]
              },
              {
                id: 'mat243-ch1-t1-l2',
                title: 'Logical Equivalences',
                duration: '16 min',
                type: 'lesson',
                content: "Two propositions are logically equivalent (≡) if they have the same truth table.\n\n**IMPORTANT EQUIVALENCES**\n\n**Double Negation:**\n¬(¬p) ≡ p\n\n**De Morgan's Laws:**\n¬(p ∧ q) ≡ (¬p) ∨ (¬q)\n¬(p ∨ q) ≡ (¬p) ∧ (¬q)\n\"To negate an AND, negate each part and change to OR\"\n\n**Contrapositive:**\n(p → q) ≡ (¬q → ¬p)\nBoth say the same thing!\n\n**NOT Equivalent:**\n(p → q) ≢ (q → p) (converse—different meaning)\n(p → q) ≢ (¬p → ¬q) (inverse—different meaning)\n\n**Distribution:**\np ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)\np ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r)\n\n**Conditional Equivalence:**\np → q ≡ ¬p ∨ q\n\"If p then q\" means \"not-p or q\"\n\n**TAUTOLOGY and CONTRADICTION**\n• Tautology: always true (e.g., p ∨ ¬p)\n• Contradiction: always false (e.g., p ∧ ¬p)\n\n**EXAMPLE: Prove (p → q) ≡ (¬q → ¬p)**\np → q ≡ ¬p ∨ q (conditional equivalence)\n¬q → ¬p ≡ ¬(¬q) ∨ ¬p ≡ q ∨ ¬p ≡ ¬p ∨ q ✓",
                keyPoints: [
                  'De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q',
                  'Contrapositive: (p → q) ≡ (¬q → ¬p)',
                  'p → q ≡ ¬p ∨ q',
                  'Tautology = always true; Contradiction = always false'
                ]
              }
            ]
          },
          {
            id: 'mat243-ch1-t2',
            number: '1.2',
            title: 'Proof Techniques',
            lessons: [
              {
                id: 'mat243-ch1-t2-l1',
                title: 'Direct Proof and Proof by Contrapositive',
                duration: '20 min',
                type: 'lesson',
                content: "**DIRECT PROOF**\nTo prove p → q:\n1. Assume p is true\n2. Use definitions, axioms, and known results\n3. Conclude q is true\n\n**EXAMPLE: If n is odd, then n² is odd**\nProof: Let n be odd.\nBy definition, n = 2k + 1 for some integer k.\nn² = (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1\nThis is 2m + 1 where m = 2k² + 2k, so n² is odd. ∎\n\n**PROOF BY CONTRAPOSITIVE**\nTo prove p → q, prove ¬q → ¬p instead.\n(They're logically equivalent!)\n\n**EXAMPLE: If n² is even, then n is even**\nContrapositive: If n is odd, then n² is odd.\n(We just proved this above!)\nSo the original statement is true. ∎\n\n**PROOF BY CONTRADICTION**\nTo prove p:\n1. Assume ¬p\n2. Derive a contradiction (something both true and false)\n3. Conclude p must be true\n\n**EXAMPLE: √2 is irrational**\nAssume √2 is rational, so √2 = a/b in lowest terms.\n2 = a²/b², so a² = 2b²\na² is even, so a is even (by contrapositive). Write a = 2k.\n(2k)² = 2b², so 4k² = 2b², so b² = 2k²\nb² is even, so b is even.\nBut then a and b are both even, contradicting \"lowest terms.\"\nThus √2 is irrational. ∎\n\n**PROOF BY CASES**\nDivide into exhaustive cases and prove each separately.\n\n**EXAMPLE: n² + n is even for all integers n**\nCase 1: n is even. n = 2k, so n² + n = 4k² + 2k = 2(2k² + k). Even. ✓\nCase 2: n is odd. n = 2k+1, so n² + n = 4k²+4k+1 + 2k+1 = 4k²+6k+2 = 2(2k²+3k+1). Even. ✓",
                keyPoints: [
                  'Direct: Assume p, derive q',
                  'Contrapositive: Prove ¬q → ¬p instead',
                  'Contradiction: Assume ¬p, find impossibility',
                  'Cases: Split into exhaustive scenarios'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat243-ch2',
        number: 2,
        title: 'Combinatorics',
        duration: '4hr',
        topics: [
          {
            id: 'mat243-ch2-t1',
            number: '2.1',
            title: 'Counting Principles',
            lessons: [
              {
                id: 'mat243-ch2-t1-l1',
                title: 'Permutations and Combinations',
                duration: '20 min',
                type: 'lesson',
                content: "**FUNDAMENTAL COUNTING PRINCIPLES**\n\n**Product Rule:**\nIf task A can be done in m ways and task B in n ways, then A followed by B can be done in m × n ways.\n\n**Sum Rule:**\nIf task A can be done in m ways OR task B in n ways (mutually exclusive), total ways = m + n.\n\n**PERMUTATIONS (Order Matters)**\n\n**All n objects:**\nn! = n × (n-1) × ... × 2 × 1\n\n**r objects from n:**\nP(n,r) = n!/(n-r)! = n × (n-1) × ... × (n-r+1)\n\nExample: Arrange 3 letters from {A,B,C,D,E}\nP(5,3) = 5!/2! = 5 × 4 × 3 = 60\n\n**COMBINATIONS (Order Doesn't Matter)**\n\n**r objects from n:**\nC(n,r) = (n choose r) = n!/[r!(n-r)!]\n\nExample: Choose 3 letters from {A,B,C,D,E}\nC(5,3) = 5!/(3!2!) = (5×4×3)/(3×2×1) = 10\n\n**KEY RELATIONSHIP**\nP(n,r) = r! × C(n,r)\n\"Arrange r things\" = \"Choose r things\" × \"Arrange those r\"\n\n**USEFUL IDENTITIES**\n• C(n,r) = C(n, n-r)\n• C(n,0) = C(n,n) = 1\n• C(n,1) = n\n• C(n,r) + C(n,r+1) = C(n+1,r+1) (Pascal's identity)\n\n**WITH REPETITION**\n• Permutations with repetition: nʳ\n• Combinations with repetition: C(n+r-1, r)\n\n**PERMUTATIONS OF MULTISETS**\nIf n objects have n₁ of type 1, n₂ of type 2, ...:\nn!/(n₁! × n₂! × ...)\n\nExample: Arrangements of \"MISSISSIPPI\"\n11!/(4!4!2!1!) = 34,650",
                keyPoints: [
                  'P(n,r) = n!/(n-r)! - order matters',
                  'C(n,r) = n!/[r!(n-r)!] - order doesn\'t matter',
                  'Multiset permutations: n!/(n₁!n₂!...)',
                  'With repetition: permutations = nʳ'
                ],
                flashcards: [
                  { id: 'mat243-comb-fc1', front: 'What is the formula for C(n,r)?', back: 'C(n,r) = n! / [r!(n-r)!]. This counts the number of ways to choose r items from n items when order doesn\'t matter.', hint: 'n! divided by product of two factorials' },
                  { id: 'mat243-comb-fc2', front: 'When do you use permutations vs combinations?', back: 'Use permutations P(n,r) when order matters (arrangements). Use combinations C(n,r) when order doesn\'t matter (selections). Example: lottery numbers = combination; race finishing order = permutation.', hint: 'Does swapping two items create a new outcome?' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat243-ch3',
        number: 3,
        title: 'Graph Theory',
        duration: '4hr',
        topics: [
          {
            id: 'mat243-ch3-t1',
            number: '3.1',
            title: 'Graph Basics',
            lessons: [
              {
                id: 'mat243-ch3-t1-l1',
                title: 'Definitions and Representations',
                duration: '18 min',
                type: 'lesson',
                content: "A graph G = (V, E) consists of vertices V and edges E connecting pairs of vertices.\n\n**TERMINOLOGY**\n• Vertex (node): fundamental unit\n• Edge: connection between two vertices\n• Degree deg(v): number of edges incident to v\n• Adjacent: two vertices connected by an edge\n• Path: sequence of vertices connected by edges\n• Cycle: path that starts and ends at same vertex\n• Connected: path exists between any two vertices\n\n**TYPES OF GRAPHS**\n• Simple graph: no loops, no multiple edges\n• Multigraph: allows multiple edges\n• Directed graph (digraph): edges have direction\n• Weighted graph: edges have weights/costs\n• Complete graph Kn: edge between every pair of vertices\n• Bipartite: vertices split into two sets, edges only between sets\n\n**HANDSHAKING LEMMA**\nΣ deg(v) = 2|E|\nSum of all degrees = twice the number of edges\nCorollary: number of odd-degree vertices is even\n\n**REPRESENTATIONS**\n\n**Adjacency Matrix:**\nA[i][j] = 1 if edge (i,j) exists, 0 otherwise\n• Space: O(n²)\n• Check edge: O(1)\n• List neighbors: O(n)\n\n**Adjacency List:**\nFor each vertex, list its neighbors\n• Space: O(n + m)\n• Check edge: O(degree)\n• List neighbors: O(degree)\n\n**PATHS AND CONNECTIVITY**\n• Euler path: visits every edge exactly once\n• Euler circuit: Euler path that returns to start\n• Hamilton path: visits every vertex exactly once\n• Hamilton cycle: Hamilton path that returns to start\n\n**EULER'S THEOREM**\n• Euler circuit exists iff graph is connected and every vertex has even degree\n• Euler path exists iff connected and exactly 0 or 2 vertices have odd degree",
                keyPoints: [
                  'G = (V, E) with vertices and edges',
                  'Handshaking: Σdeg(v) = 2|E|',
                  'Adjacency matrix: O(n²) space, O(1) edge check',
                  'Euler circuit: all degrees even'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== MAT 267 - Calculus for Engineers III ====================
  {
    id: 'mat267',
    title: 'Calculus for Engineers III',
    code: 'MAT 267',
    subject: 'math',
    description: 'Multivariable calculus: partial derivatives, multiple integrals, vector calculus, line and surface integrals',
    chapters: [
      {
        id: 'mat267-ch1',
        number: 1,
        title: 'Partial Derivatives',
        duration: '4hr',
        topics: [
          {
            id: 'mat267-ch1-t1',
            number: '1.1',
            title: 'Functions of Several Variables',
            lessons: [
              {
                id: 'mat267-ch1-t1-l1',
                title: 'Partial Derivatives and the Gradient',
                duration: '20 min',
                type: 'lesson',
                content: "For f(x,y), the partial derivative ∂f/∂x treats y as constant.\n\n**NOTATION**\n∂f/∂x = fₓ = f₁ = ∂₁f\n∂f/∂y = fᵧ = f₂ = ∂₂f\n\n**COMPUTING PARTIAL DERIVATIVES**\nTreat other variables as constants and differentiate normally.\n\nExample: f(x,y) = x²y + sin(xy)\n∂f/∂x = 2xy + y cos(xy)\n∂f/∂y = x² + x cos(xy)\n\n**HIGHER-ORDER PARTIALS**\nfₓₓ = ∂²f/∂x² (differentiate with respect to x twice)\nfₓᵧ = ∂²f/∂y∂x (first x, then y)\nfᵧₓ = ∂²f/∂x∂y (first y, then x)\n\n**CLAIRAUT'S THEOREM**\nIf fₓᵧ and fᵧₓ are continuous, then fₓᵧ = fᵧₓ\n(Mixed partials are equal—order doesn't matter)\n\n**THE GRADIENT**\n∇f = (∂f/∂x, ∂f/∂y) = fₓî + fᵧĵ\n\nThe gradient:\n• Points in direction of maximum increase\n• |∇f| = rate of maximum increase\n• Is perpendicular to level curves\n\n**DIRECTIONAL DERIVATIVE**\nDᵤf = ∇f · u = |∇f| cos θ\n\nRate of change in direction u (unit vector)\n• Maximum when u parallel to ∇f\n• Zero when u perpendicular to ∇f\n• Minimum when u opposite to ∇f\n\n**TANGENT PLANE**\nTo surface z = f(x,y) at point (a,b,f(a,b)):\nz - f(a,b) = fₓ(a,b)(x - a) + fᵧ(a,b)(y - b)",
                keyPoints: [
                  '∂f/∂x: treat other variables as constants',
                  'Mixed partials equal if continuous (Clairaut)',
                  '∇f points toward maximum increase',
                  'Dᵤf = ∇f · u for directional derivative'
                ],
                visualExamples: [
                  {
                    title: 'Gradient Properties',
                    mainFormula: '∇f = (∂f/∂x, ∂f/∂y)',
                    formulaBoxes: [
                      { formula: 'Direction: max increase', description: 'Gradient points uphill', highlight: true },
                      { formula: 'Magnitude: |∇f|', description: 'Rate of steepest ascent', highlight: true },
                      { formula: '∇f ⊥ level curves', description: 'Perpendicular to contours', highlight: false }
                    ],
                    explanation: 'The gradient captures both the direction and rate of fastest change.'
                  }
                ],
                flashcards: [
                  { id: 'mat267-fc1', front: 'What does the gradient ∇f represent geometrically?', back: 'The gradient: (1) Points in the direction of maximum increase of f, (2) Has magnitude equal to the maximum rate of increase, (3) Is perpendicular to level curves/surfaces of f.', hint: 'Think about climbing a hill' },
                  { id: 'mat267-fc2', front: 'What is the directional derivative Dᵤf?', back: 'Dᵤf = ∇f · u, where u is a unit vector. It measures the rate of change of f in direction u. Maximum when u ∥ ∇f, zero when u ⊥ ∇f.', hint: 'Dot product of gradient with direction' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat267-ch2',
        number: 2,
        title: 'Multiple Integrals',
        duration: '5hr',
        topics: [
          {
            id: 'mat267-ch2-t1',
            number: '2.1',
            title: 'Double and Triple Integrals',
            lessons: [
              {
                id: 'mat267-ch2-t1-l1',
                title: 'Setting Up Double Integrals',
                duration: '22 min',
                type: 'lesson',
                content: "Double integrals compute volume, mass, and other quantities over 2D regions.\n\n**ITERATED INTEGRALS**\n∬_R f(x,y) dA = ∫ₐᵇ [∫_{g₁(x)}^{g₂(x)} f(x,y) dy] dx\n\nOr with reversed order:\n= ∫_c^d [∫_{h₁(y)}^{h₂(y)} f(x,y) dx] dy\n\n**FUBINI'S THEOREM**\nIf f is continuous on R = [a,b] × [c,d]:\n∬_R f dA = ∫ₐᵇ ∫_c^d f(x,y) dy dx = ∫_c^d ∫ₐᵇ f(x,y) dx dy\n\nOrder of integration can be switched.\n\n**TYPE I REGION (Vertical strips)**\nR = {(x,y) : a ≤ x ≤ b, g₁(x) ≤ y ≤ g₂(x)}\n∬_R f dA = ∫ₐᵇ ∫_{g₁(x)}^{g₂(x)} f(x,y) dy dx\n\nIntegrate y first, then x.\n\n**TYPE II REGION (Horizontal strips)**\nR = {(x,y) : c ≤ y ≤ d, h₁(y) ≤ x ≤ h₂(y)}\n∬_R f dA = ∫_c^d ∫_{h₁(y)}^{h₂(y)} f(x,y) dx dy\n\nIntegrate x first, then y.\n\n**APPLICATIONS**\n• Volume: ∬_R f(x,y) dA (f ≥ 0)\n• Area: ∬_R 1 dA\n• Average value: (1/Area) ∬_R f dA\n• Mass: ∬_R ρ(x,y) dA (density ρ)\n• Center of mass: x̄ = ∬xρ dA / ∬ρ dA\n\n**POLAR COORDINATES**\nFor circular regions, use x = r cos θ, y = r sin θ\ndA = r dr dθ (don't forget the r!)\n\n∬_R f(x,y) dA = ∫∫ f(r cos θ, r sin θ) · r dr dθ",
                keyPoints: [
                  'Iterated integral: integrate inner first',
                  'Type I: y-limits are functions of x',
                  'Type II: x-limits are functions of y',
                  'Polar: dA = r dr dθ'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat267-ch3',
        number: 3,
        title: 'Vector Calculus',
        duration: '5hr',
        topics: [
          {
            id: 'mat267-ch3-t1',
            number: '3.1',
            title: 'Line and Surface Integrals',
            lessons: [
              {
                id: 'mat267-ch3-t1-l1',
                title: 'Line Integrals and Work',
                duration: '20 min',
                type: 'lesson',
                content: "Line integrals integrate along curves, computing work, circulation, and flux.\n\n**PARAMETRIC CURVES**\nCurve C: r(t) = (x(t), y(t)) for a ≤ t ≤ b\ndr = r'(t)dt = (dx/dt, dy/dt)dt\n\n**LINE INTEGRAL OF A SCALAR FIELD**\n∫_C f ds = ∫ₐᵇ f(r(t)) |r'(t)| dt\n\nwhere ds = |r'(t)| dt is arc length element\n\n**LINE INTEGRAL OF A VECTOR FIELD**\n∫_C F · dr = ∫ₐᵇ F(r(t)) · r'(t) dt\n\n= ∫_C (P dx + Q dy) for F = (P, Q)\n\n**WORK**\nWork done by force F along path C:\nW = ∫_C F · dr\n\n**CONSERVATIVE VECTOR FIELDS**\nF is conservative if F = ∇f for some potential function f.\n\nEquivalent conditions:\n• ∫_C F · dr depends only on endpoints (path independent)\n• ∮_C F · dr = 0 for all closed curves C\n• ∂P/∂y = ∂Q/∂x (in simply connected domains)\n\n**FUNDAMENTAL THEOREM FOR LINE INTEGRALS**\nIf F = ∇f, then:\n∫_C F · dr = f(B) - f(A)\n\nwhere A and B are endpoints.\n\n**GREEN'S THEOREM**\nRelates line integral around closed curve to double integral:\n\n∮_C (P dx + Q dy) = ∬_D (∂Q/∂x - ∂P/∂y) dA\n\nC is counterclockwise boundary of D.\n\n**APPLICATIONS**\n• Area: A = ½ ∮_C (x dy - y dx)\n• Work in conservative field: W = f(end) - f(start)",
                keyPoints: [
                  '∫_C F · dr = ∫ₐᵇ F(r(t)) · r\'(t) dt',
                  'Conservative: F = ∇f, path independent',
                  'FTC for line integrals: ∫_C ∇f · dr = f(B) - f(A)',
                  'Green: ∮(P dx + Q dy) = ∬(Qₓ - Pᵧ) dA'
                ]
              },
              {
                id: 'mat267-ch3-t1-l2',
                title: 'Divergence and Curl',
                duration: '18 min',
                type: 'lesson',
                content: "Divergence and curl describe local behavior of vector fields.\n\n**DIVERGENCE (∇ · F)**\nFor F = (P, Q, R):\ndiv F = ∇ · F = ∂P/∂x + ∂Q/∂y + ∂R/∂z\n\nMeasures \"outward flux per unit volume\" — sources/sinks\n• div F > 0: source (expanding)\n• div F < 0: sink (compressing)\n• div F = 0: incompressible\n\n**CURL (∇ × F)**\ncurl F = ∇ × F = |î  ĵ  k̂ |\n                  |∂/∂x ∂/∂y ∂/∂z|\n                  |P   Q   R  |\n\n= (∂R/∂y - ∂Q/∂z)î - (∂R/∂x - ∂P/∂z)ĵ + (∂Q/∂x - ∂P/∂y)k̂\n\nMeasures local \"rotation\" or \"circulation\"\n• curl F = 0: irrotational (no local spinning)\n\n**IMPORTANT IDENTITIES**\n• curl(∇f) = 0 (gradient fields are irrotational)\n• div(curl F) = 0 (curl has no sources)\n\n**DIVERGENCE THEOREM**\n∯_S F · dS = ∭_V (∇ · F) dV\n\nFlux through closed surface = integral of divergence over enclosed volume\n\n**STOKES' THEOREM**\n∮_C F · dr = ∬_S (∇ × F) · dS\n\nCirculation around closed curve = flux of curl through surface bounded by curve\n\nGeneralizes Green's theorem to 3D!\n\n**PHYSICAL MEANING**\n• Divergence: How much \"stuff\" flows out per unit volume\n• Curl: How much the field \"rotates\" around a point\n• Stokes: Total rotation around boundary = net curl through surface",
                keyPoints: [
                  'div F = ∂P/∂x + ∂Q/∂y + ∂R/∂z (source/sink)',
                  'curl F = ∇ × F (rotation)',
                  'Divergence Thm: ∯F·dS = ∭(∇·F)dV',
                  'Stokes: ∮F·dr = ∬(∇×F)·dS'
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
