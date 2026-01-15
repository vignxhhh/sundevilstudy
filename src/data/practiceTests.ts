import { PracticeTest } from '@/types/course';

export const practiceTests: PracticeTest[] = [
  // ==================== MAT 265 - Calculus I Tests ====================
  {
    id: 'mat265-midterm1',
    title: 'MAT 265 Midterm 1: Limits & Derivatives',
    courseId: 'calc1',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'mat265-m1-q1',
        question: 'Evaluate: lim(x→3) (x² - 9)/(x - 3)',
        options: ['0', '6', '3', 'Does not exist'],
        correctAnswer: 1,
        explanation: 'Factor numerator as (x+3)(x-3), cancel (x-3), then substitute x=3 to get 6.',
        difficulty: 'easy',
        topic: 'Limits'
      },
      {
        id: 'mat265-m1-q2',
        question: 'What is the derivative of f(x) = x⁴ - 3x² + 2x - 5?',
        options: ['4x³ - 6x + 2', '4x³ - 3x + 2', '4x⁴ - 6x² + 2x', 'x³ - 6x + 2'],
        correctAnswer: 0,
        explanation: 'Apply power rule to each term: 4x³ - 6x + 2. Constants disappear.',
        difficulty: 'easy',
        topic: 'Derivatives'
      },
      {
        id: 'mat265-m1-q3',
        question: 'Find dy/dx if y = sin(3x²)',
        options: ['cos(3x²)', '6x·cos(3x²)', '3x²·cos(3x²)', 'cos(6x)'],
        correctAnswer: 1,
        explanation: 'Chain rule: derivative of outer sin is cos(3x²), times derivative of inner 3x² which is 6x.',
        difficulty: 'medium',
        topic: 'Chain Rule'
      },
      {
        id: 'mat265-m1-q4',
        question: 'For f(x) = (x² + 1)/(x - 1), find f\'(x) using the quotient rule.',
        options: ['(x² - 2x - 1)/(x-1)²', '(2x² - 2x)/(x-1)²', '2x/(x-1)', '(x² + 2x + 1)/(x-1)²'],
        correctAnswer: 0,
        explanation: 'Quotient rule: [(x-1)(2x) - (x²+1)(1)]/(x-1)² = (2x² - 2x - x² - 1)/(x-1)² = (x² - 2x - 1)/(x-1)²',
        difficulty: 'medium',
        topic: 'Quotient Rule'
      },
      {
        id: 'mat265-m1-q5',
        question: 'At what x-value does f(x) = x³ - 3x + 2 have a horizontal tangent?',
        options: ['x = 0', 'x = 1 and x = -1', 'x = 3', 'x = 2'],
        correctAnswer: 1,
        explanation: 'Horizontal tangent when f\'(x) = 0. f\'(x) = 3x² - 3 = 0 → x² = 1 → x = ±1',
        difficulty: 'medium',
        topic: 'Applications'
      },
      {
        id: 'mat265-m1-q6',
        question: 'Evaluate: lim(x→∞) (3x² + 2x)/(x² - 5)',
        options: ['0', '3', '∞', '-3'],
        correctAnswer: 1,
        explanation: 'Divide numerator and denominator by x². As x→∞, get 3/1 = 3.',
        difficulty: 'medium',
        topic: 'Limits at Infinity'
      },
      {
        id: 'mat265-m1-q7',
        question: 'If f(x) = e^(2x), what is f\'\'(x)?',
        options: ['2e^(2x)', '4e^(2x)', 'e^(2x)', '2e^(2x) + 2'],
        correctAnswer: 1,
        explanation: 'f\'(x) = 2e^(2x), f\'\'(x) = 4e^(2x). Each derivative multiplies by 2.',
        difficulty: 'easy',
        topic: 'Exponential Derivatives'
      },
      {
        id: 'mat265-m1-q8',
        question: 'Find dy/dx for x² + y² = 25 using implicit differentiation.',
        options: ['y/x', '-x/y', '-y/x', 'x/y'],
        correctAnswer: 1,
        explanation: 'Differentiate: 2x + 2y(dy/dx) = 0. Solve: dy/dx = -2x/(2y) = -x/y',
        difficulty: 'medium',
        topic: 'Implicit Differentiation'
      },
      {
        id: 'mat265-m1-q9',
        question: 'What is the derivative of ln(x³)?',
        options: ['3/x', '1/(x³)', '3x²/x³', '1/(3x)'],
        correctAnswer: 0,
        explanation: 'ln(x³) = 3ln(x), so derivative is 3·(1/x) = 3/x. Or use chain rule.',
        difficulty: 'easy',
        topic: 'Logarithmic Derivatives'
      },
      {
        id: 'mat265-m1-q10',
        question: 'A function is continuous at x = a if which conditions hold?',
        options: [
          'f(a) is defined only',
          'lim(x→a) f(x) exists only',
          'f(a) is defined, lim exists, and lim equals f(a)',
          'The function is differentiable at a'
        ],
        correctAnswer: 2,
        explanation: 'Continuity requires all three: f(a) defined, limit exists, and limit equals f(a).',
        difficulty: 'easy',
        topic: 'Continuity'
      }
    ]
  },
  {
    id: 'mat265-final',
    title: 'MAT 265 Final Exam Practice',
    courseId: 'calc1',
    duration: '120',
    passingScore: 12,
    questions: [
      {
        id: 'mat265-f-q1',
        question: 'Evaluate ∫(3x² + 2x - 1)dx',
        options: ['x³ + x² - x + C', '6x + 2 + C', '3x³ + x² - x + C', 'x³ + x² + x + C'],
        correctAnswer: 0,
        explanation: 'Integrate term by term: 3x³/3 + 2x²/2 - x + C = x³ + x² - x + C',
        difficulty: 'easy',
        topic: 'Integration'
      },
      {
        id: 'mat265-f-q2',
        question: 'Find the area under y = x² from x = 0 to x = 2.',
        options: ['4', '8/3', '2', '4/3'],
        correctAnswer: 1,
        explanation: '∫₀² x² dx = [x³/3]₀² = 8/3 - 0 = 8/3',
        difficulty: 'medium',
        topic: 'Definite Integrals'
      },
      {
        id: 'mat265-f-q3',
        question: 'Use substitution to evaluate ∫2x·cos(x²)dx',
        options: ['sin(x²) + C', '2sin(x²) + C', '-sin(x²) + C', 'cos(x²) + C'],
        correctAnswer: 0,
        explanation: 'Let u = x², du = 2x dx. ∫cos(u)du = sin(u) + C = sin(x²) + C',
        difficulty: 'medium',
        topic: 'U-Substitution'
      },
      {
        id: 'mat265-f-q4',
        question: 'What is the critical point of f(x) = x³ - 12x + 5?',
        options: ['x = 0', 'x = 2 and x = -2', 'x = 4', 'x = 12'],
        correctAnswer: 1,
        explanation: 'f\'(x) = 3x² - 12 = 0 → x² = 4 → x = ±2',
        difficulty: 'medium',
        topic: 'Critical Points'
      },
      {
        id: 'mat265-f-q5',
        question: 'Find the inflection point of f(x) = x³ - 6x² + 9x + 1.',
        options: ['x = 0', 'x = 1', 'x = 2', 'x = 3'],
        correctAnswer: 2,
        explanation: 'f\'\'(x) = 6x - 12 = 0 → x = 2. This is where concavity changes.',
        difficulty: 'medium',
        topic: 'Concavity'
      },
      {
        id: 'mat265-f-q6',
        question: 'Evaluate ∫e^(3x)dx',
        options: ['e^(3x) + C', '3e^(3x) + C', 'e^(3x)/3 + C', 'e^(3x)/x + C'],
        correctAnswer: 2,
        explanation: 'The antiderivative of e^(ax) is e^(ax)/a. Here a = 3.',
        difficulty: 'easy',
        topic: 'Exponential Integration'
      },
      {
        id: 'mat265-f-q7',
        question: 'Find the absolute maximum of f(x) = -x² + 4x on [0, 5].',
        options: ['0', '4', '5', '-5'],
        correctAnswer: 1,
        explanation: 'f\'(x) = -2x + 4 = 0 → x = 2. f(0) = 0, f(2) = 4, f(5) = -5. Max is 4.',
        difficulty: 'medium',
        topic: 'Optimization'
      },
      {
        id: 'mat265-f-q8',
        question: 'What is ∫(1/x)dx?',
        options: ['x⁻¹ + C', 'ln|x| + C', '-1/x² + C', 'log(x) + C'],
        correctAnswer: 1,
        explanation: 'The antiderivative of 1/x is the natural logarithm: ln|x| + C',
        difficulty: 'easy',
        topic: 'Integration'
      },
      {
        id: 'mat265-f-q9',
        question: 'Using the Mean Value Theorem, for f(x) = x² on [1, 3], find c.',
        options: ['c = 1', 'c = 2', 'c = 3', 'c = 4'],
        correctAnswer: 1,
        explanation: 'f\'(c) = (f(3) - f(1))/(3-1) → 2c = (9-1)/2 = 4 → c = 2',
        difficulty: 'hard',
        topic: 'Mean Value Theorem'
      },
      {
        id: 'mat265-f-q10',
        question: 'Evaluate lim(x→0) (sin x)/x',
        options: ['0', '1', '∞', 'Does not exist'],
        correctAnswer: 1,
        explanation: 'This is a fundamental limit. lim(x→0) sin(x)/x = 1',
        difficulty: 'easy',
        topic: 'Special Limits'
      },
      {
        id: 'mat265-f-q11',
        question: 'Find the derivative of arctan(x).',
        options: ['1/(1+x²)', '-1/(1+x²)', '1/√(1-x²)', 'sec²(x)'],
        correctAnswer: 0,
        explanation: 'The derivative of arctan(x) is 1/(1+x²). This is a standard result.',
        difficulty: 'medium',
        topic: 'Inverse Trig'
      },
      {
        id: 'mat265-f-q12',
        question: 'If f(x) = x·ln(x), find f\'(x).',
        options: ['1/x', 'ln(x)', 'ln(x) + 1', 'x/ln(x)'],
        correctAnswer: 2,
        explanation: 'Product rule: f\'(x) = 1·ln(x) + x·(1/x) = ln(x) + 1',
        difficulty: 'medium',
        topic: 'Product Rule'
      },
      {
        id: 'mat265-f-q13',
        question: 'Evaluate ∫₀^π sin(x)dx',
        options: ['0', '1', '2', '-2'],
        correctAnswer: 2,
        explanation: '∫sin(x)dx = -cos(x). [-cos(x)]₀^π = -cos(π) + cos(0) = 1 + 1 = 2',
        difficulty: 'easy',
        topic: 'Definite Integrals'
      },
      {
        id: 'mat265-f-q14',
        question: 'A rectangle has perimeter 20. What dimensions maximize area?',
        options: ['2 × 8', '4 × 6', '5 × 5', '3 × 7'],
        correctAnswer: 2,
        explanation: 'If 2l + 2w = 20, then A = lw = l(10-l). Max when dA/dl = 10-2l = 0 → l = 5.',
        difficulty: 'medium',
        topic: 'Optimization'
      },
      {
        id: 'mat265-f-q15',
        question: 'What is the second derivative test for local extrema?',
        options: [
          'If f\'\'(c) > 0, local max; if f\'\'(c) < 0, local min',
          'If f\'\'(c) > 0, local min; if f\'\'(c) < 0, local max',
          'If f\'\'(c) = 0, it\'s a local extremum',
          'The second derivative doesn\'t determine extrema'
        ],
        correctAnswer: 1,
        explanation: 'f\'\'(c) > 0 means concave up, so local min. f\'\'(c) < 0 means concave down, so local max.',
        difficulty: 'medium',
        topic: 'Extrema'
      }
    ]
  },

  // ==================== PHY 121 - University Physics I Tests ====================
  {
    id: 'phy121-midterm1',
    title: 'PHY 121 Midterm 1: Mechanics',
    courseId: 'physics1',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'phy121-m1-q1',
        question: 'An object is thrown upward with initial velocity 20 m/s. How high does it go? (g = 10 m/s²)',
        options: ['10 m', '20 m', '40 m', '200 m'],
        correctAnswer: 1,
        explanation: 'At max height, v = 0. Using v² = v₀² - 2gh: 0 = 400 - 20h → h = 20 m',
        difficulty: 'medium',
        topic: 'Kinematics'
      },
      {
        id: 'phy121-m1-q2',
        question: 'A 5 kg block accelerates at 2 m/s². What is the net force?',
        options: ['2.5 N', '10 N', '3 N', '7 N'],
        correctAnswer: 1,
        explanation: 'F = ma = 5 kg × 2 m/s² = 10 N',
        difficulty: 'easy',
        topic: 'Newton\'s Laws'
      },
      {
        id: 'phy121-m1-q3',
        question: 'Two forces of 3 N and 4 N act perpendicular to each other. What is the resultant?',
        options: ['1 N', '5 N', '7 N', '12 N'],
        correctAnswer: 1,
        explanation: 'R = √(3² + 4²) = √(9 + 16) = √25 = 5 N (Pythagorean theorem)',
        difficulty: 'easy',
        topic: 'Vectors'
      },
      {
        id: 'phy121-m1-q4',
        question: 'A car travels 100 m in 5 s starting from rest. What is its acceleration?',
        options: ['4 m/s²', '8 m/s²', '20 m/s²', '40 m/s²'],
        correctAnswer: 1,
        explanation: 'Using x = ½at²: 100 = ½a(25) → a = 200/25 = 8 m/s²',
        difficulty: 'medium',
        topic: 'Kinematics'
      },
      {
        id: 'phy121-m1-q5',
        question: 'A 2 kg object has kinetic energy 16 J. What is its speed?',
        options: ['2 m/s', '4 m/s', '8 m/s', '16 m/s'],
        correctAnswer: 1,
        explanation: 'KE = ½mv² → 16 = ½(2)v² → v² = 16 → v = 4 m/s',
        difficulty: 'easy',
        topic: 'Energy'
      },
      {
        id: 'phy121-m1-q6',
        question: 'What is the work done lifting a 10 kg object 5 m? (g = 10 m/s²)',
        options: ['50 J', '100 J', '500 J', '2 J'],
        correctAnswer: 2,
        explanation: 'W = mgh = 10 × 10 × 5 = 500 J',
        difficulty: 'easy',
        topic: 'Work and Energy'
      },
      {
        id: 'phy121-m1-q7',
        question: 'A projectile is launched at 45°. Which statement is true at the highest point?',
        options: [
          'Both velocity components are zero',
          'Only vertical velocity is zero',
          'Only horizontal velocity is zero',
          'Acceleration is zero'
        ],
        correctAnswer: 1,
        explanation: 'At max height, vy = 0, but vx remains constant. Acceleration is always g downward.',
        difficulty: 'medium',
        topic: 'Projectile Motion'
      },
      {
        id: 'phy121-m1-q8',
        question: 'The coefficient of friction between a box and floor is 0.5. If the box weighs 100 N, what is the friction force when pushed?',
        options: ['50 N', '100 N', '200 N', '25 N'],
        correctAnswer: 0,
        explanation: 'f = μN = 0.5 × 100 = 50 N',
        difficulty: 'easy',
        topic: 'Friction'
      },
      {
        id: 'phy121-m1-q9',
        question: 'In an elastic collision, which quantities are conserved?',
        options: [
          'Momentum only',
          'Kinetic energy only',
          'Both momentum and kinetic energy',
          'Neither'
        ],
        correctAnswer: 2,
        explanation: 'Elastic collisions conserve both momentum and kinetic energy.',
        difficulty: 'medium',
        topic: 'Collisions'
      },
      {
        id: 'phy121-m1-q10',
        question: 'A ball on a string moves in a horizontal circle. The tension provides what type of acceleration?',
        options: ['Tangential', 'Centripetal', 'Both', 'Neither'],
        correctAnswer: 1,
        explanation: 'Tension points toward the center, providing centripetal (center-seeking) acceleration.',
        difficulty: 'medium',
        topic: 'Circular Motion'
      }
    ]
  },

  // ==================== CHM 113 - General Chemistry Tests ====================
  {
    id: 'chm113-midterm1',
    title: 'CHM 113 Midterm 1: Atomic Structure & Bonding',
    courseId: 'genchem1',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'chm113-m1-q1',
        question: 'How many protons, neutrons, and electrons are in ¹⁴C?',
        options: ['6, 8, 6', '6, 6, 8', '8, 6, 6', '14, 6, 6'],
        correctAnswer: 0,
        explanation: 'Carbon has Z=6 (6 protons, 6 electrons). Mass 14 means 14-6=8 neutrons.',
        difficulty: 'easy',
        topic: 'Atomic Structure'
      },
      {
        id: 'chm113-m1-q2',
        question: 'What is the electron configuration of Fe (Z=26)?',
        options: [
          '[Ar] 4s² 3d⁶',
          '[Ar] 3d⁸',
          '[Ar] 4s² 4d⁶',
          '[Ar] 3d⁶ 4s²'
        ],
        correctAnswer: 0,
        explanation: '4s fills before 3d. Fe: [Ar] 4s² 3d⁶. Note the order of writing can vary.',
        difficulty: 'medium',
        topic: 'Electron Configuration'
      },
      {
        id: 'chm113-m1-q3',
        question: 'Which has the largest atomic radius?',
        options: ['Na', 'Mg', 'Al', 'Si'],
        correctAnswer: 0,
        explanation: 'Atomic radius decreases across a period. Na is leftmost, so largest.',
        difficulty: 'easy',
        topic: 'Periodic Trends'
      },
      {
        id: 'chm113-m1-q4',
        question: 'What type of bond forms between Na and Cl?',
        options: ['Covalent', 'Ionic', 'Metallic', 'Hydrogen'],
        correctAnswer: 1,
        explanation: 'Metal + nonmetal form ionic bonds. Na transfers electron to Cl.',
        difficulty: 'easy',
        topic: 'Chemical Bonding'
      },
      {
        id: 'chm113-m1-q5',
        question: 'What is the molecular geometry of H₂O?',
        options: ['Linear', 'Trigonal planar', 'Bent', 'Tetrahedral'],
        correctAnswer: 2,
        explanation: 'O has 2 bonding pairs and 2 lone pairs. Bent geometry (~104.5°).',
        difficulty: 'medium',
        topic: 'VSEPR'
      },
      {
        id: 'chm113-m1-q6',
        question: 'How many moles are in 44 g of CO₂? (C=12, O=16)',
        options: ['0.5 mol', '1 mol', '2 mol', '44 mol'],
        correctAnswer: 1,
        explanation: 'Molar mass of CO₂ = 12 + 2(16) = 44 g/mol. 44g ÷ 44g/mol = 1 mol',
        difficulty: 'easy',
        topic: 'Mole Concept'
      },
      {
        id: 'chm113-m1-q7',
        question: 'In the quantum model, what does the principal quantum number (n) describe?',
        options: ['Shape of orbital', 'Energy level/size', 'Orientation', 'Spin'],
        correctAnswer: 1,
        explanation: 'n determines the energy level and overall size of the orbital.',
        difficulty: 'medium',
        topic: 'Quantum Numbers'
      },
      {
        id: 'chm113-m1-q8',
        question: 'Which element has the highest electronegativity?',
        options: ['Oxygen', 'Fluorine', 'Chlorine', 'Nitrogen'],
        correctAnswer: 1,
        explanation: 'Fluorine is the most electronegative element (EN = 4.0).',
        difficulty: 'easy',
        topic: 'Electronegativity'
      },
      {
        id: 'chm113-m1-q9',
        question: 'What is the hybridization of carbon in CH₄?',
        options: ['sp', 'sp²', 'sp³', 'sp³d'],
        correctAnswer: 2,
        explanation: 'Carbon has 4 bonds, no lone pairs. 4 electron domains → sp³ hybridization.',
        difficulty: 'medium',
        topic: 'Hybridization'
      },
      {
        id: 'chm113-m1-q10',
        question: 'What intermolecular force is strongest in H₂O?',
        options: ['London dispersion', 'Dipole-dipole', 'Hydrogen bonding', 'Ionic bonding'],
        correctAnswer: 2,
        explanation: 'H-F, H-O, H-N bonds create hydrogen bonding, the strongest IMF here.',
        difficulty: 'medium',
        topic: 'Intermolecular Forces'
      }
    ]
  },

  // ==================== CSE 110 - Intro to Programming Tests ====================
  {
    id: 'cse110-midterm1',
    title: 'CSE 110 Midterm 1: Programming Fundamentals',
    courseId: 'cse110',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'cse110-m1-q1',
        question: 'What is the output of: print(3 + 4 * 2)?',
        options: ['14', '11', '10', '24'],
        correctAnswer: 1,
        explanation: 'Multiplication has higher precedence. 4*2=8, then 3+8=11.',
        difficulty: 'easy',
        topic: 'Operators'
      },
      {
        id: 'cse110-m1-q2',
        question: 'Which is the correct way to declare a variable in Java?',
        options: ['x = 5', 'int x = 5;', 'var x: int = 5', 'declare x = 5'],
        correctAnswer: 1,
        explanation: 'Java requires type declaration: int x = 5;',
        difficulty: 'easy',
        topic: 'Variables'
      },
      {
        id: 'cse110-m1-q3',
        question: 'What does the modulo operator (%) return?',
        options: ['Quotient', 'Remainder', 'Product', 'Difference'],
        correctAnswer: 1,
        explanation: 'The modulo operator returns the remainder of integer division.',
        difficulty: 'easy',
        topic: 'Operators'
      },
      {
        id: 'cse110-m1-q4',
        question: 'In a for loop "for(int i=0; i<5; i++)", how many times does it execute?',
        options: ['4', '5', '6', '0'],
        correctAnswer: 1,
        explanation: 'i goes 0,1,2,3,4 (5 values) before reaching 5 and stopping.',
        difficulty: 'easy',
        topic: 'Loops'
      },
      {
        id: 'cse110-m1-q5',
        question: 'What is the correct syntax for an if-else statement?',
        options: [
          'if x > 5 then { } else { }',
          'if (x > 5) { } else { }',
          'if x > 5: else:',
          'when (x > 5) { } otherwise { }'
        ],
        correctAnswer: 1,
        explanation: 'Java/C-style: if (condition) { } else { }',
        difficulty: 'easy',
        topic: 'Conditionals'
      },
      {
        id: 'cse110-m1-q6',
        question: 'What is "int[] arr = new int[5];" creating?',
        options: [
          'An array of 5 integers',
          'An array with values 0-4',
          'A variable holding 5',
          'An error'
        ],
        correctAnswer: 0,
        explanation: 'This creates an array that can hold 5 integers, indexed 0-4.',
        difficulty: 'medium',
        topic: 'Arrays'
      },
      {
        id: 'cse110-m1-q7',
        question: 'What does "break" do inside a loop?',
        options: [
          'Skips to next iteration',
          'Exits the loop immediately',
          'Pauses execution',
          'Restarts the loop'
        ],
        correctAnswer: 1,
        explanation: 'break immediately exits the innermost loop.',
        difficulty: 'easy',
        topic: 'Control Flow'
      },
      {
        id: 'cse110-m1-q8',
        question: 'Which loop is guaranteed to execute at least once?',
        options: ['for', 'while', 'do-while', 'foreach'],
        correctAnswer: 2,
        explanation: 'do-while checks condition after executing, so runs at least once.',
        difficulty: 'medium',
        topic: 'Loops'
      },
      {
        id: 'cse110-m1-q9',
        question: 'What is the result of: 5 / 2 in integer arithmetic?',
        options: ['2.5', '2', '3', '2.0'],
        correctAnswer: 1,
        explanation: 'Integer division truncates: 5/2 = 2 (remainder 1 is discarded).',
        difficulty: 'easy',
        topic: 'Data Types'
      },
      {
        id: 'cse110-m1-q10',
        question: 'What does "==" compare for objects?',
        options: [
          'Content/values',
          'Memory addresses/references',
          'Type only',
          'Size in bytes'
        ],
        correctAnswer: 1,
        explanation: '== compares references. Use .equals() to compare content.',
        difficulty: 'medium',
        topic: 'Object Comparison'
      }
    ]
  },

  // ==================== BIO 181 - General Biology Tests ====================
  {
    id: 'bio181-midterm1',
    title: 'BIO 181 Midterm 1: Cell Biology & Genetics',
    courseId: 'genbio1',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'bio181-m1-q1',
        question: 'What is the powerhouse of the cell?',
        options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi apparatus'],
        correctAnswer: 2,
        explanation: 'Mitochondria produce ATP through cellular respiration.',
        difficulty: 'easy',
        topic: 'Cell Structure'
      },
      {
        id: 'bio181-m1-q2',
        question: 'Which molecule carries genetic information?',
        options: ['RNA', 'Protein', 'DNA', 'Lipid'],
        correctAnswer: 2,
        explanation: 'DNA (deoxyribonucleic acid) stores genetic information.',
        difficulty: 'easy',
        topic: 'Molecular Biology'
      },
      {
        id: 'bio181-m1-q3',
        question: 'In Mendelian genetics, what is the genotype ratio of Aa × Aa?',
        options: ['1:2:1', '3:1', '1:1', '9:3:3:1'],
        correctAnswer: 0,
        explanation: 'Aa × Aa gives 1 AA : 2 Aa : 1 aa (genotype ratio 1:2:1).',
        difficulty: 'medium',
        topic: 'Genetics'
      },
      {
        id: 'bio181-m1-q4',
        question: 'What phase of mitosis involves chromosome alignment at the cell\'s equator?',
        options: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'],
        correctAnswer: 1,
        explanation: 'Metaphase: chromosomes align at the metaphase plate (cell equator).',
        difficulty: 'easy',
        topic: 'Cell Division'
      },
      {
        id: 'bio181-m1-q5',
        question: 'What is the complementary base pair for Adenine in DNA?',
        options: ['Cytosine', 'Guanine', 'Thymine', 'Uracil'],
        correctAnswer: 2,
        explanation: 'A pairs with T, G pairs with C in DNA. (In RNA, A pairs with U)',
        difficulty: 'easy',
        topic: 'DNA Structure'
      },
      {
        id: 'bio181-m1-q6',
        question: 'What is the net ATP yield from one glucose in aerobic respiration?',
        options: ['2 ATP', '4 ATP', '36-38 ATP', '100 ATP'],
        correctAnswer: 2,
        explanation: 'Aerobic respiration yields approximately 36-38 ATP per glucose.',
        difficulty: 'medium',
        topic: 'Cellular Respiration'
      },
      {
        id: 'bio181-m1-q7',
        question: 'Which organelle is responsible for protein synthesis?',
        options: ['Mitochondria', 'Ribosome', 'Lysosome', 'Nucleus'],
        correctAnswer: 1,
        explanation: 'Ribosomes translate mRNA into proteins.',
        difficulty: 'easy',
        topic: 'Cell Structure'
      },
      {
        id: 'bio181-m1-q8',
        question: 'What is the purpose of meiosis?',
        options: [
          'Growth and repair',
          'Production of gametes',
          'Asexual reproduction',
          'Protein synthesis'
        ],
        correctAnswer: 1,
        explanation: 'Meiosis produces haploid gametes (sex cells) for sexual reproduction.',
        difficulty: 'easy',
        topic: 'Cell Division'
      },
      {
        id: 'bio181-m1-q9',
        question: 'What type of transport requires ATP?',
        options: ['Diffusion', 'Osmosis', 'Facilitated diffusion', 'Active transport'],
        correctAnswer: 3,
        explanation: 'Active transport moves molecules against concentration gradient using ATP.',
        difficulty: 'medium',
        topic: 'Cell Transport'
      },
      {
        id: 'bio181-m1-q10',
        question: 'During transcription, what is produced from DNA?',
        options: ['Protein', 'mRNA', 'tRNA', 'Another DNA strand'],
        correctAnswer: 1,
        explanation: 'Transcription produces mRNA from a DNA template.',
        difficulty: 'easy',
        topic: 'Gene Expression'
      }
    ]
  },

  // ==================== CSE 205 - Object-Oriented Programming ====================
  {
    id: 'cse205-midterm',
    title: 'CSE 205 Midterm: OOP Fundamentals',
    courseId: 'cse205',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'cse205-m-q1',
        question: 'What is encapsulation in OOP?',
        options: [
          'Creating new classes from existing ones',
          'Bundling data and methods while hiding internal details',
          'Using one interface for different implementations',
          'Storing objects in memory'
        ],
        correctAnswer: 1,
        explanation: 'Encapsulation bundles data (fields) and methods together while hiding internal implementation details using access modifiers.',
        difficulty: 'easy',
        topic: 'OOP Fundamentals'
      },
      {
        id: 'cse205-m-q2',
        question: 'Which access modifier allows access only within the same class?',
        options: ['public', 'protected', 'default', 'private'],
        correctAnswer: 3,
        explanation: 'private restricts access to the same class only. public allows access everywhere, protected allows subclasses.',
        difficulty: 'easy',
        topic: 'Access Modifiers'
      },
      {
        id: 'cse205-m-q3',
        question: 'What is the output of: ArrayList<Integer> list = new ArrayList<>(); list.add(5); list.add(3); System.out.println(list.size());',
        options: ['0', '1', '2', '8'],
        correctAnswer: 2,
        explanation: 'Two elements were added to the list, so size() returns 2.',
        difficulty: 'easy',
        topic: 'ArrayList'
      },
      {
        id: 'cse205-m-q4',
        question: 'In a singly linked list, what is the time complexity of inserting at the head?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
        correctAnswer: 0,
        explanation: 'Inserting at the head only requires updating the head pointer - constant time O(1).',
        difficulty: 'medium',
        topic: 'LinkedList'
      },
      {
        id: 'cse205-m-q5',
        question: 'Which data structure follows Last-In-First-Out (LIFO)?',
        options: ['Queue', 'Stack', 'LinkedList', 'ArrayList'],
        correctAnswer: 1,
        explanation: 'Stack is LIFO - the last element pushed is the first one popped. Queue is FIFO.',
        difficulty: 'easy',
        topic: 'Stack'
      },
      {
        id: 'cse205-m-q6',
        question: 'What keyword is used to inherit from a parent class in Java?',
        options: ['inherits', 'implements', 'extends', 'super'],
        correctAnswer: 2,
        explanation: 'The extends keyword establishes inheritance. implements is for interfaces.',
        difficulty: 'easy',
        topic: 'Inheritance'
      },
      {
        id: 'cse205-m-q7',
        question: 'What is polymorphism?',
        options: [
          'Having multiple constructors',
          'Objects of different classes responding differently to the same method call',
          'Hiding implementation details',
          'Creating objects from classes'
        ],
        correctAnswer: 1,
        explanation: 'Polymorphism means "many forms" - same method call can behave differently based on the object type.',
        difficulty: 'medium',
        topic: 'Polymorphism'
      },
      {
        id: 'cse205-m-q8',
        question: 'In a Queue, elements are removed from the:',
        options: ['Front (head)', 'Back (tail)', 'Middle', 'Random position'],
        correctAnswer: 0,
        explanation: 'Queue is FIFO - elements are added at the back (enqueue) and removed from the front (dequeue).',
        difficulty: 'easy',
        topic: 'Queue'
      },
      {
        id: 'cse205-m-q9',
        question: 'What is the base case in recursion?',
        options: [
          'The recursive call itself',
          'The condition that stops recursion',
          'The return type of the function',
          'The first parameter'
        ],
        correctAnswer: 1,
        explanation: 'The base case is the condition that stops recursion to prevent infinite calls.',
        difficulty: 'medium',
        topic: 'Recursion'
      },
      {
        id: 'cse205-m-q10',
        question: 'Binary Search Tree property states:',
        options: [
          'Left child < parent < right child',
          'All children > parent',
          'All children < parent',
          'Random ordering'
        ],
        correctAnswer: 0,
        explanation: 'In a BST, all left subtree values are less than the parent, and all right subtree values are greater.',
        difficulty: 'medium',
        topic: 'Binary Search Tree'
      }
    ]
  },

  // ==================== CSE 310 - Data Structures and Algorithms ====================
  {
    id: 'cse310-midterm',
    title: 'CSE 310 Midterm: Algorithm Analysis',
    courseId: 'cse310',
    duration: '75',
    passingScore: 8,
    questions: [
      {
        id: 'cse310-m-q1',
        question: 'What is the time complexity of binary search?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
        correctAnswer: 2,
        explanation: 'Binary search halves the search space each iteration, giving O(log n) time complexity.',
        difficulty: 'easy',
        topic: 'Algorithm Analysis'
      },
      {
        id: 'cse310-m-q2',
        question: 'Which sorting algorithm has worst-case O(n²) but average-case O(n log n)?',
        options: ['Merge Sort', 'Quick Sort', 'Heap Sort', 'Bubble Sort'],
        correctAnswer: 1,
        explanation: 'Quick Sort has O(n log n) average case but degrades to O(n²) when pivot selection is poor.',
        difficulty: 'medium',
        topic: 'Sorting'
      },
      {
        id: 'cse310-m-q3',
        question: 'In the Master Theorem for T(n) = 2T(n/2) + n, what is T(n)?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        correctAnswer: 1,
        explanation: 'This is Case 2: f(n) = Θ(n^log_b(a)) = Θ(n), so T(n) = Θ(n log n). This is Merge Sort.',
        difficulty: 'hard',
        topic: 'Recurrences'
      },
      {
        id: 'cse310-m-q4',
        question: 'What data structure is used in BFS (Breadth-First Search)?',
        options: ['Stack', 'Queue', 'Heap', 'Hash Table'],
        correctAnswer: 1,
        explanation: 'BFS uses a Queue to explore nodes level by level. DFS uses a Stack.',
        difficulty: 'medium',
        topic: 'Graph Algorithms'
      },
      {
        id: 'cse310-m-q5',
        question: 'Hash table average case lookup time is:',
        options: ['O(n)', 'O(log n)', 'O(1)', 'O(n²)'],
        correctAnswer: 2,
        explanation: 'With a good hash function and low load factor, hash table operations are O(1) on average.',
        difficulty: 'easy',
        topic: 'Hash Tables'
      },
      {
        id: 'cse310-m-q6',
        question: 'Which algorithm finds shortest paths from a single source in a weighted graph?',
        options: ['DFS', 'BFS', 'Dijkstra\'s', 'Prim\'s'],
        correctAnswer: 2,
        explanation: 'Dijkstra\'s algorithm finds shortest paths from one source to all other vertices.',
        difficulty: 'medium',
        topic: 'Graph Algorithms'
      },
      {
        id: 'cse310-m-q7',
        question: 'The height of a balanced BST with n nodes is:',
        options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
        correctAnswer: 1,
        explanation: 'A balanced BST maintains height O(log n), ensuring efficient operations.',
        difficulty: 'medium',
        topic: 'Trees'
      },
      {
        id: 'cse310-m-q8',
        question: 'Dynamic programming is best suited for problems with:',
        options: [
          'No overlapping subproblems',
          'Overlapping subproblems and optimal substructure',
          'Random inputs only',
          'Fixed-size arrays only'
        ],
        correctAnswer: 1,
        explanation: 'DP works when subproblems overlap (solved multiple times) and optimal solutions contain optimal sub-solutions.',
        difficulty: 'medium',
        topic: 'Dynamic Programming'
      },
      {
        id: 'cse310-m-q9',
        question: 'Time complexity of heapify operation:',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctAnswer: 1,
        explanation: 'Heapify (sift down) traverses at most the height of the tree, which is O(log n).',
        difficulty: 'medium',
        topic: 'Heaps'
      },
      {
        id: 'cse310-m-q10',
        question: 'What is the lower bound for comparison-based sorting?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        correctAnswer: 1,
        explanation: 'Any comparison-based sort must make Ω(n log n) comparisons in the worst case.',
        difficulty: 'hard',
        topic: 'Sorting'
      }
    ]
  },

  // ==================== MAT 266 - Calculus II ====================
  {
    id: 'mat266-midterm',
    title: 'MAT 266 Midterm: Integration Techniques',
    courseId: 'mat266',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'mat266-m-q1',
        question: 'Evaluate ∫x·e^x dx',
        options: ['xe^x - e^x + C', 'xe^x + e^x + C', 'e^x + C', 'x²e^x/2 + C'],
        correctAnswer: 0,
        explanation: 'Integration by parts: u = x, dv = e^x dx. ∫x·e^x dx = xe^x - ∫e^x dx = xe^x - e^x + C',
        difficulty: 'medium',
        topic: 'Integration by Parts'
      },
      {
        id: 'mat266-m-q2',
        question: 'What substitution works for ∫sin³x·cos²x dx?',
        options: ['u = sin x', 'u = cos x', 'u = tan x', 'u = x'],
        correctAnswer: 1,
        explanation: 'When you have odd power of sin, save one sin and convert rest to cos, then u = cos x.',
        difficulty: 'medium',
        topic: 'Trigonometric Integrals'
      },
      {
        id: 'mat266-m-q3',
        question: 'For ∫1/(x² + 4) dx, use substitution:',
        options: ['x = 2tan(θ)', 'x = 2sin(θ)', 'x = 2sec(θ)', 'u = x² + 4'],
        correctAnswer: 0,
        explanation: 'For a² + x², use x = a·tan(θ). Here a = 2, so x = 2tan(θ).',
        difficulty: 'medium',
        topic: 'Trigonometric Substitution'
      },
      {
        id: 'mat266-m-q4',
        question: 'The partial fraction decomposition of 1/[x(x+1)] is:',
        options: ['1/x - 1/(x+1)', '1/x + 1/(x+1)', '2/x - 1/(x+1)', 'x/(x+1)'],
        correctAnswer: 0,
        explanation: '1/[x(x+1)] = A/x + B/(x+1). Solving: A = 1, B = -1.',
        difficulty: 'medium',
        topic: 'Partial Fractions'
      },
      {
        id: 'mat266-m-q5',
        question: 'The improper integral ∫₁^∞ 1/x² dx equals:',
        options: ['Diverges', '0', '1', '∞'],
        correctAnswer: 2,
        explanation: '∫₁^∞ x⁻² dx = [-x⁻¹]₁^∞ = 0 - (-1) = 1. Converges since p = 2 > 1.',
        difficulty: 'medium',
        topic: 'Improper Integrals'
      },
      {
        id: 'mat266-m-q6',
        question: 'Does the series Σ(1/n) converge?',
        options: ['Yes, to 1', 'Yes, to e', 'No, diverges', 'Yes, to ln(2)'],
        correctAnswer: 2,
        explanation: 'The harmonic series Σ(1/n) diverges. This is a p-series with p = 1 ≤ 1.',
        difficulty: 'easy',
        topic: 'Series'
      },
      {
        id: 'mat266-m-q7',
        question: 'The ratio test for Σaₙ: if lim|aₙ₊₁/aₙ| = L, the series converges if:',
        options: ['L > 1', 'L < 1', 'L = 1', 'L = 0 only'],
        correctAnswer: 1,
        explanation: 'Ratio test: L < 1 converges absolutely, L > 1 diverges, L = 1 is inconclusive.',
        difficulty: 'medium',
        topic: 'Convergence Tests'
      },
      {
        id: 'mat266-m-q8',
        question: 'Taylor series for e^x centered at 0 is:',
        options: ['Σxⁿ/n!', 'Σxⁿ', 'Σnxⁿ', 'Σx²ⁿ/(2n)!'],
        correctAnswer: 0,
        explanation: 'e^x = 1 + x + x²/2! + x³/3! + ... = Σxⁿ/n! for n = 0 to ∞.',
        difficulty: 'easy',
        topic: 'Taylor Series'
      },
      {
        id: 'mat266-m-q9',
        question: 'The arc length formula for y = f(x) from a to b is:',
        options: ['∫√(1 + (dy/dx)²) dx', '∫(dy/dx) dx', '∫y dx', '∫√(y) dx'],
        correctAnswer: 0,
        explanation: 'Arc length L = ∫ₐᵇ √(1 + (f\'(x))²) dx',
        difficulty: 'medium',
        topic: 'Applications'
      },
      {
        id: 'mat266-m-q10',
        question: 'What is the interval of convergence for Σxⁿ/n?',
        options: ['(-1, 1)', '[-1, 1)', '(-1, 1]', '[-1, 1]'],
        correctAnswer: 1,
        explanation: 'Radius is 1. At x = 1: harmonic series diverges. At x = -1: alternating harmonic converges. So [-1, 1).',
        difficulty: 'hard',
        topic: 'Power Series'
      }
    ]
  },

  // ==================== BIO 181 - General Biology ====================
  {
    id: 'bio181-midterm',
    title: 'BIO 181 Midterm: Cell Biology',
    courseId: 'bio181',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'bio181-m-q1',
        question: 'Which property of water allows insects to walk on its surface?',
        options: ['High specific heat', 'Surface tension (cohesion)', 'Universal solvent', 'High heat of vaporization'],
        correctAnswer: 1,
        explanation: 'Surface tension from cohesion (hydrogen bonding between water molecules) creates a "skin" on water.',
        difficulty: 'easy',
        topic: 'Water Properties'
      },
      {
        id: 'bio181-m-q2',
        question: 'The monomer of proteins is:',
        options: ['Nucleotide', 'Monosaccharide', 'Amino acid', 'Fatty acid'],
        correctAnswer: 2,
        explanation: 'Proteins are polymers made of amino acids linked by peptide bonds.',
        difficulty: 'easy',
        topic: 'Macromolecules'
      },
      {
        id: 'bio181-m-q3',
        question: 'Which organelle is the "powerhouse" of the cell?',
        options: ['Nucleus', 'Ribosome', 'Mitochondrion', 'Golgi apparatus'],
        correctAnswer: 2,
        explanation: 'Mitochondria produce ATP through cellular respiration.',
        difficulty: 'easy',
        topic: 'Cell Structure'
      },
      {
        id: 'bio181-m-q4',
        question: 'Enzymes lower the:',
        options: ['Activation energy', 'ΔG of reaction', 'Products', 'Reactants'],
        correctAnswer: 0,
        explanation: 'Enzymes are biological catalysts that lower activation energy, speeding up reactions without changing ΔG.',
        difficulty: 'medium',
        topic: 'Enzymes'
      },
      {
        id: 'bio181-m-q5',
        question: 'In photosynthesis, where does the light reaction occur?',
        options: ['Stroma', 'Thylakoid membrane', 'Cytoplasm', 'Nucleus'],
        correctAnswer: 1,
        explanation: 'Light reactions occur in thylakoid membranes; Calvin cycle occurs in the stroma.',
        difficulty: 'medium',
        topic: 'Photosynthesis'
      },
      {
        id: 'bio181-m-q6',
        question: 'DNA replication is described as:',
        options: ['Conservative', 'Semi-conservative', 'Dispersive', 'Random'],
        correctAnswer: 1,
        explanation: 'Each new DNA molecule has one original strand and one newly synthesized strand.',
        difficulty: 'medium',
        topic: 'DNA Replication'
      },
      {
        id: 'bio181-m-q7',
        question: 'The fluid mosaic model describes:',
        options: ['DNA structure', 'Cell membrane structure', 'Protein folding', 'ATP synthesis'],
        correctAnswer: 1,
        explanation: 'The fluid mosaic model shows the cell membrane as a phospholipid bilayer with embedded proteins.',
        difficulty: 'easy',
        topic: 'Cell Membrane'
      },
      {
        id: 'bio181-m-q8',
        question: 'During which phase of mitosis do chromosomes align at the cell equator?',
        options: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'],
        correctAnswer: 1,
        explanation: 'Metaphase: chromosomes align at the metaphase plate (cell equator) before separation.',
        difficulty: 'medium',
        topic: 'Cell Division'
      },
      {
        id: 'bio181-m-q9',
        question: 'ATP is produced during glycolysis in the:',
        options: ['Mitochondria', 'Cytoplasm', 'Nucleus', 'Chloroplast'],
        correctAnswer: 1,
        explanation: 'Glycolysis occurs in the cytoplasm and produces 2 ATP per glucose.',
        difficulty: 'medium',
        topic: 'Cellular Respiration'
      },
      {
        id: 'bio181-m-q10',
        question: 'A hypertonic solution causes a cell to:',
        options: ['Swell', 'Shrink', 'Stay the same', 'Divide'],
        correctAnswer: 1,
        explanation: 'In hypertonic solution, water leaves the cell by osmosis, causing it to shrink (crenation).',
        difficulty: 'medium',
        topic: 'Osmosis'
      }
    ]
  },

  // ==================== CHM 116 - General Chemistry II ====================
  {
    id: 'chm116-midterm',
    title: 'CHM 116 Midterm: Equilibrium & Kinetics',
    courseId: 'chm116',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'chm116-m-q1',
        question: 'For the reaction 2A + B ⇌ C, if [A] doubles, the reaction rate:',
        options: ['Doubles', 'Quadruples', 'Stays same', 'Halves'],
        correctAnswer: 1,
        explanation: 'Rate = k[A]²[B]. Doubling [A] means (2)² = 4 times faster.',
        difficulty: 'medium',
        topic: 'Chemical Kinetics'
      },
      {
        id: 'chm116-m-q2',
        question: 'What is the expression for Kc for: N₂ + 3H₂ ⇌ 2NH₃?',
        options: ['[NH₃]²/([N₂][H₂]³)', '[N₂][H₂]³/[NH₃]²', '[NH₃]/[N₂][H₂]', '2[NH₃]/[N₂]3[H₂]'],
        correctAnswer: 0,
        explanation: 'Kc = products/reactants with stoichiometric coefficients as exponents.',
        difficulty: 'easy',
        topic: 'Equilibrium'
      },
      {
        id: 'chm116-m-q3',
        question: 'Adding more reactant to a system at equilibrium will:',
        options: ['Shift toward products', 'Shift toward reactants', 'No effect', 'Stop the reaction'],
        correctAnswer: 0,
        explanation: 'Le Chatelier\'s principle: the system shifts to consume added reactant (toward products).',
        difficulty: 'easy',
        topic: 'Le Chatelier\'s Principle'
      },
      {
        id: 'chm116-m-q4',
        question: 'A buffer solution resists pH changes because it contains:',
        options: ['Strong acid only', 'Strong base only', 'Weak acid and its conjugate base', 'Pure water'],
        correctAnswer: 2,
        explanation: 'Buffers contain a weak acid/base pair that can absorb added H⁺ or OH⁻.',
        difficulty: 'medium',
        topic: 'Buffers'
      },
      {
        id: 'chm116-m-q5',
        question: 'The pH of a 0.001 M HCl solution is:',
        options: ['1', '2', '3', '4'],
        correctAnswer: 2,
        explanation: 'HCl is strong acid: [H⁺] = 0.001 = 10⁻³. pH = -log(10⁻³) = 3.',
        difficulty: 'easy',
        topic: 'Acids and Bases'
      },
      {
        id: 'chm116-m-q6',
        question: 'Which has the highest entropy?',
        options: ['Ice at 0°C', 'Water at 25°C', 'Steam at 100°C', 'All equal'],
        correctAnswer: 2,
        explanation: 'Gases have highest entropy (most disorder), then liquids, then solids.',
        difficulty: 'easy',
        topic: 'Thermodynamics'
      },
      {
        id: 'chm116-m-q7',
        question: 'A reaction is spontaneous when:',
        options: ['ΔG > 0', 'ΔG < 0', 'ΔG = 0', 'ΔH > 0'],
        correctAnswer: 1,
        explanation: 'Negative Gibbs free energy (ΔG < 0) indicates a spontaneous process.',
        difficulty: 'medium',
        topic: 'Thermodynamics'
      },
      {
        id: 'chm116-m-q8',
        question: 'Half-life of a first-order reaction:',
        options: ['Depends on initial concentration', 'Is constant', 'Increases with concentration', 'Is zero'],
        correctAnswer: 1,
        explanation: 't₁/₂ = 0.693/k for first-order reactions - independent of concentration.',
        difficulty: 'medium',
        topic: 'Kinetics'
      },
      {
        id: 'chm116-m-q9',
        question: 'At the equivalence point of a strong acid-strong base titration, pH is:',
        options: ['< 7', '= 7', '> 7', 'Undefined'],
        correctAnswer: 1,
        explanation: 'Strong acid + strong base produces neutral salt + water. pH = 7.',
        difficulty: 'medium',
        topic: 'Titration'
      },
      {
        id: 'chm116-m-q10',
        question: 'If Q > K for a reaction:',
        options: ['Reaction proceeds forward', 'Reaction proceeds backward', 'At equilibrium', 'Reaction stops'],
        correctAnswer: 1,
        explanation: 'When Q > K, there are too many products; reaction shifts left toward reactants.',
        difficulty: 'medium',
        topic: 'Equilibrium'
      }
    ]
  },

  // ==================== PHY 131 - University Physics II ====================
  {
    id: 'phy131-midterm',
    title: 'PHY 131 Midterm: Electromagnetism',
    courseId: 'phy131',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'phy131-m-q1',
        question: 'Coulomb\'s law states that electrostatic force is proportional to:',
        options: ['q₁q₂/r', 'q₁q₂/r²', 'q₁q₂·r', 'q₁q₂·r²'],
        correctAnswer: 1,
        explanation: 'F = kq₁q₂/r². Force is proportional to product of charges, inversely to distance squared.',
        difficulty: 'easy',
        topic: 'Electrostatics'
      },
      {
        id: 'phy131-m-q2',
        question: 'Electric field points:',
        options: ['Away from positive charges', 'Toward positive charges', 'Parallel to charges', 'Has no direction'],
        correctAnswer: 0,
        explanation: 'Electric field points away from positive charges and toward negative charges.',
        difficulty: 'easy',
        topic: 'Electric Field'
      },
      {
        id: 'phy131-m-q3',
        question: 'The unit of electric potential is:',
        options: ['Newton', 'Coulomb', 'Volt', 'Ampere'],
        correctAnswer: 2,
        explanation: 'Electric potential (voltage) is measured in Volts. 1 V = 1 J/C.',
        difficulty: 'easy',
        topic: 'Electric Potential'
      },
      {
        id: 'phy131-m-q4',
        question: 'Capacitance of a parallel plate capacitor increases when:',
        options: ['Plate area decreases', 'Distance between plates increases', 'Dielectric constant increases', 'Charge decreases'],
        correctAnswer: 2,
        explanation: 'C = κε₀A/d. Capacitance increases with area (A), dielectric (κ), and decreases with distance (d).',
        difficulty: 'medium',
        topic: 'Capacitors'
      },
      {
        id: 'phy131-m-q5',
        question: 'Ohm\'s law relates:',
        options: ['V = IR', 'P = IV', 'E = mc²', 'F = ma'],
        correctAnswer: 0,
        explanation: 'Ohm\'s law: V = IR. Voltage equals current times resistance.',
        difficulty: 'easy',
        topic: 'Circuits'
      },
      {
        id: 'phy131-m-q6',
        question: 'In a series circuit, total resistance:',
        options: ['R = R₁ + R₂ + ...', '1/R = 1/R₁ + 1/R₂ + ...', 'R = R₁ × R₂', 'R = R₁/R₂'],
        correctAnswer: 0,
        explanation: 'Series: R_total = R₁ + R₂ + ... Parallel: 1/R_total = 1/R₁ + 1/R₂ + ...',
        difficulty: 'easy',
        topic: 'Circuits'
      },
      {
        id: 'phy131-m-q7',
        question: 'The magnetic force on a moving charge is:',
        options: ['F = qE', 'F = qvB sin θ', 'F = kq₁q₂/r²', 'F = mg'],
        correctAnswer: 1,
        explanation: 'Magnetic force: F = qvB sin θ, where θ is the angle between v and B.',
        difficulty: 'medium',
        topic: 'Magnetism'
      },
      {
        id: 'phy131-m-q8',
        question: 'Faraday\'s law states that induced EMF depends on:',
        options: ['Static magnetic field', 'Rate of change of magnetic flux', 'Electric field only', 'Temperature'],
        correctAnswer: 1,
        explanation: 'EMF = -dΦ/dt. Induced voltage is proportional to the rate of change of magnetic flux.',
        difficulty: 'medium',
        topic: 'Electromagnetic Induction'
      },
      {
        id: 'phy131-m-q9',
        question: 'Power dissipated in a resistor:',
        options: ['P = V²/R', 'P = IR', 'P = V/I', 'P = R/V²'],
        correctAnswer: 0,
        explanation: 'P = IV = I²R = V²/R. All are equivalent forms.',
        difficulty: 'medium',
        topic: 'Power'
      },
      {
        id: 'phy131-m-q10',
        question: 'An LC circuit oscillates at frequency:',
        options: ['f = 1/(2π√LC)', 'f = 2π√LC', 'f = LC', 'f = 1/LC'],
        correctAnswer: 0,
        explanation: 'LC oscillation frequency: f = 1/(2π√LC), or ω = 1/√LC.',
        difficulty: 'hard',
        topic: 'AC Circuits'
      }
    ]
  },

  // ==================== MAT 243 - Discrete Math ====================
  {
    id: 'mat243-midterm',
    title: 'MAT 243 Midterm: Logic & Proofs',
    courseId: 'mat243',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'mat243-m-q1',
        question: 'The negation of "All students passed" is:',
        options: ['All students failed', 'Some students passed', 'Some students failed', 'No students passed'],
        correctAnswer: 2,
        explanation: '¬(∀x P(x)) ≡ ∃x ¬P(x). "Not all passed" = "At least one failed".',
        difficulty: 'medium',
        topic: 'Logic'
      },
      {
        id: 'mat243-m-q2',
        question: 'p → q is logically equivalent to:',
        options: ['q → p', '¬p ∨ q', 'p ∧ q', '¬p → ¬q'],
        correctAnswer: 1,
        explanation: 'p → q ≡ ¬p ∨ q. "If p then q" = "Not p or q".',
        difficulty: 'medium',
        topic: 'Logic'
      },
      {
        id: 'mat243-m-q3',
        question: 'How many subsets does a set with 5 elements have?',
        options: ['5', '10', '25', '32'],
        correctAnswer: 3,
        explanation: 'A set with n elements has 2ⁿ subsets. 2⁵ = 32.',
        difficulty: 'easy',
        topic: 'Set Theory'
      },
      {
        id: 'mat243-m-q4',
        question: 'In proof by contradiction, we assume:',
        options: ['The statement is true', 'The negation is true', 'Both true and false', 'Nothing'],
        correctAnswer: 1,
        explanation: 'Assume the negation, derive a contradiction, conclude the original statement is true.',
        difficulty: 'medium',
        topic: 'Proof Techniques'
      },
      {
        id: 'mat243-m-q5',
        question: 'The number of ways to arrange n distinct objects is:',
        options: ['n', 'n²', 'n!', '2ⁿ'],
        correctAnswer: 2,
        explanation: 'n! (n factorial) = n × (n-1) × ... × 2 × 1 permutations.',
        difficulty: 'easy',
        topic: 'Combinatorics'
      },
      {
        id: 'mat243-m-q6',
        question: 'C(n, r) = n!/[r!(n-r)!] gives the number of:',
        options: ['Permutations', 'Combinations', 'Functions', 'Relations'],
        correctAnswer: 1,
        explanation: 'C(n, r) counts combinations (selections where order doesn\'t matter).',
        difficulty: 'easy',
        topic: 'Combinatorics'
      },
      {
        id: 'mat243-m-q7',
        question: 'A relation R is an equivalence relation if it is:',
        options: ['Reflexive only', 'Symmetric only', 'Reflexive, symmetric, and transitive', 'Antisymmetric'],
        correctAnswer: 2,
        explanation: 'Equivalence relation requires all three: reflexive, symmetric, transitive.',
        difficulty: 'medium',
        topic: 'Relations'
      },
      {
        id: 'mat243-m-q8',
        question: 'In strong induction, we assume P(k) holds for:',
        options: ['k only', 'All values ≤ k', 'k+1 only', 'No values'],
        correctAnswer: 1,
        explanation: 'Strong induction assumes P(1), P(2), ..., P(k) are all true to prove P(k+1).',
        difficulty: 'medium',
        topic: 'Induction'
      },
      {
        id: 'mat243-m-q9',
        question: 'A function f: A → B is bijective if it is:',
        options: ['Injective only', 'Surjective only', 'Both injective and surjective', 'Neither'],
        correctAnswer: 2,
        explanation: 'Bijective = one-to-one (injective) AND onto (surjective).',
        difficulty: 'medium',
        topic: 'Functions'
      },
      {
        id: 'mat243-m-q10',
        question: 'The recurrence aₙ = aₙ₋₁ + aₙ₋₂ with a₁=a₂=1 defines:',
        options: ['Powers of 2', 'Fibonacci sequence', 'Factorial', 'Arithmetic sequence'],
        correctAnswer: 1,
        explanation: 'Fibonacci: each term is the sum of the two preceding terms, starting with 1, 1.',
        difficulty: 'easy',
        topic: 'Recurrences'
      }
    ]
  },

  // ==================== CSE 330 - Operating Systems ====================
  {
    id: 'cse330-midterm',
    title: 'CSE 330 Midterm: OS Concepts',
    courseId: 'cse330',
    duration: '75',
    passingScore: 7,
    questions: [
      {
        id: 'cse330-m-q1',
        question: 'The OS component that decides which process runs next is the:',
        options: ['Memory manager', 'Scheduler', 'File system', 'Device driver'],
        correctAnswer: 1,
        explanation: 'The scheduler (part of the kernel) decides CPU allocation among processes.',
        difficulty: 'easy',
        topic: 'Process Management'
      },
      {
        id: 'cse330-m-q2',
        question: 'A process in the blocked state is waiting for:',
        options: ['CPU time', 'An I/O event or resource', 'Memory', 'User input only'],
        correctAnswer: 1,
        explanation: 'Blocked processes wait for I/O completion or a resource to become available.',
        difficulty: 'easy',
        topic: 'Process States'
      },
      {
        id: 'cse330-m-q3',
        question: 'Threads within the same process share:',
        options: ['Stack', 'Registers', 'Address space and open files', 'Nothing'],
        correctAnswer: 2,
        explanation: 'Threads share the process\'s address space, open files, and global variables. Each has its own stack and registers.',
        difficulty: 'medium',
        topic: 'Threads'
      },
      {
        id: 'cse330-m-q4',
        question: 'Deadlock requires all four conditions: mutual exclusion, hold and wait, no preemption, and:',
        options: ['Starvation', 'Circular wait', 'Priority inversion', 'Race condition'],
        correctAnswer: 1,
        explanation: 'All four Coffman conditions are needed: mutual exclusion, hold and wait, no preemption, circular wait.',
        difficulty: 'medium',
        topic: 'Deadlock'
      },
      {
        id: 'cse330-m-q5',
        question: 'Virtual memory allows processes to use more memory than physically available using:',
        options: ['CPU registers', 'Paging/swapping to disk', 'Network storage', 'Cache only'],
        correctAnswer: 1,
        explanation: 'Virtual memory uses disk as an extension of RAM, swapping pages between memory and disk.',
        difficulty: 'medium',
        topic: 'Virtual Memory'
      },
      {
        id: 'cse330-m-q6',
        question: 'A page fault occurs when:',
        options: ['Memory is full', 'The requested page is not in physical memory', 'CPU overheats', 'Disk fails'],
        correctAnswer: 1,
        explanation: 'Page fault: the required page is not in RAM and must be fetched from disk.',
        difficulty: 'medium',
        topic: 'Virtual Memory'
      },
      {
        id: 'cse330-m-q7',
        question: 'FIFO page replacement evicts:',
        options: ['Most recently used page', 'Oldest page in memory', 'Random page', 'Least frequently used'],
        correctAnswer: 1,
        explanation: 'FIFO (First-In-First-Out) removes the page that has been in memory the longest.',
        difficulty: 'easy',
        topic: 'Page Replacement'
      },
      {
        id: 'cse330-m-q8',
        question: 'A semaphore initialized to 1 acts like a:',
        options: ['Counter', 'Mutex (mutual exclusion lock)', 'Barrier', 'Condition variable'],
        correctAnswer: 1,
        explanation: 'Binary semaphore (value 0 or 1) functions as a mutex for critical section protection.',
        difficulty: 'medium',
        topic: 'Synchronization'
      },
      {
        id: 'cse330-m-q9',
        question: 'Round-robin scheduling gives each process:',
        options: ['Infinite time', 'A fixed time quantum', 'Priority-based time', 'No CPU time'],
        correctAnswer: 1,
        explanation: 'Round-robin assigns a time quantum (slice) to each process in turn.',
        difficulty: 'easy',
        topic: 'Scheduling'
      },
      {
        id: 'cse330-m-q10',
        question: 'Internal fragmentation occurs when:',
        options: ['Allocated memory blocks are larger than needed', 'Free memory is split into small pieces', 'Disk is full', 'CPU is overloaded'],
        correctAnswer: 0,
        explanation: 'Internal fragmentation: wasted space inside allocated blocks. External: free space split into unusable pieces.',
        difficulty: 'medium',
        topic: 'Memory Management'
      }
    ]
  },

  // ==================== MAT 267 - Calculus III ====================
  {
    id: 'mat267-midterm',
    title: 'MAT 267 Midterm: Multivariable Calculus',
    courseId: 'mat267',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'mat267-m-q1',
        question: 'The partial derivative ∂f/∂x treats which variable as constant?',
        options: ['x', 'y', 'Both', 'Neither'],
        correctAnswer: 1,
        explanation: 'When taking ∂f/∂x, treat y (and other variables) as constants.',
        difficulty: 'easy',
        topic: 'Partial Derivatives'
      },
      {
        id: 'mat267-m-q2',
        question: 'The gradient ∇f points in the direction of:',
        options: ['Minimum decrease', 'Maximum increase', 'No change', 'Random direction'],
        correctAnswer: 1,
        explanation: 'The gradient points in the direction of steepest ascent (maximum rate of increase).',
        difficulty: 'medium',
        topic: 'Gradient'
      },
      {
        id: 'mat267-m-q3',
        question: 'To find local extrema of f(x,y), we set:',
        options: ['f = 0', '∇f = 0 (critical points)', 'f > 0', 'f < 0'],
        correctAnswer: 1,
        explanation: 'Critical points occur where ∇f = 0 (both partial derivatives equal zero).',
        difficulty: 'medium',
        topic: 'Optimization'
      },
      {
        id: 'mat267-m-q4',
        question: 'The double integral ∬R dA gives:',
        options: ['Volume under surface', 'Area of region R', 'Perimeter', 'None'],
        correctAnswer: 1,
        explanation: '∬R 1 dA = Area of R. ∬R f(x,y) dA gives volume under z = f(x,y) over R.',
        difficulty: 'medium',
        topic: 'Double Integrals'
      },
      {
        id: 'mat267-m-q5',
        question: 'In cylindrical coordinates, the Jacobian for dV is:',
        options: ['1', 'r', 'r²', 'ρ² sin φ'],
        correctAnswer: 1,
        explanation: 'Cylindrical: dV = r dr dθ dz. The Jacobian is r.',
        difficulty: 'medium',
        topic: 'Triple Integrals'
      },
      {
        id: 'mat267-m-q6',
        question: 'A line integral ∫C F·dr is path independent if F is:',
        options: ['Zero', 'Conservative (F = ∇φ)', 'Constant', 'Perpendicular to path'],
        correctAnswer: 1,
        explanation: 'Conservative fields have path-independent line integrals and are gradients of potential functions.',
        difficulty: 'hard',
        topic: 'Line Integrals'
      },
      {
        id: 'mat267-m-q7',
        question: 'Green\'s theorem relates:',
        options: ['Volume to surface integral', 'Line integral to double integral', 'Triple to double integral', 'None'],
        correctAnswer: 1,
        explanation: 'Green\'s theorem: ∮C (P dx + Q dy) = ∬R (∂Q/∂x - ∂P/∂y) dA',
        difficulty: 'hard',
        topic: 'Vector Calculus'
      },
      {
        id: 'mat267-m-q8',
        question: 'The divergence of a vector field F measures:',
        options: ['Rotation', 'Expansion/contraction (source/sink)', 'Direction', 'Magnitude only'],
        correctAnswer: 1,
        explanation: 'div F = ∇·F measures how much the field expands (positive) or contracts (negative) at a point.',
        difficulty: 'medium',
        topic: 'Divergence'
      },
      {
        id: 'mat267-m-q9',
        question: 'The curl of a vector field measures:',
        options: ['Stretching', 'Rotation', 'Compression', 'Speed'],
        correctAnswer: 1,
        explanation: 'curl F = ∇×F measures the rotation or circulation of the field around a point.',
        difficulty: 'medium',
        topic: 'Curl'
      },
      {
        id: 'mat267-m-q10',
        question: 'To change the order of integration in a double integral:',
        options: ['Just swap dx and dy', 'Redraw the region and find new limits', 'Multiply by -1', 'Not possible'],
        correctAnswer: 1,
        explanation: 'Changing order requires re-analyzing the region to determine new limits of integration.',
        difficulty: 'medium',
        topic: 'Double Integrals'
      }
    ]
  },

  // ==================== PHY 241 - University Physics III ====================
  {
    id: 'phy241-midterm',
    title: 'PHY 241 Midterm: Waves & Optics',
    courseId: 'phy241',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'phy241-m-q1',
        question: 'The speed of light in vacuum is approximately:',
        options: ['3 × 10⁶ m/s', '3 × 10⁸ m/s', '3 × 10¹⁰ m/s', '3 × 10⁵ m/s'],
        correctAnswer: 1,
        explanation: 'c = 3 × 10⁸ m/s ≈ 300,000 km/s in vacuum.',
        difficulty: 'easy',
        topic: 'Light'
      },
      {
        id: 'phy241-m-q2',
        question: 'In the double-slit experiment, bright fringes occur when path difference is:',
        options: ['mλ (m = 0, 1, 2...)', '(m + ½)λ', 'Random', '0 only'],
        correctAnswer: 0,
        explanation: 'Constructive interference (bright) when path difference = mλ. Destructive (dark) when = (m + ½)λ.',
        difficulty: 'medium',
        topic: 'Interference'
      },
      {
        id: 'phy241-m-q3',
        question: 'Snell\'s law relates:',
        options: ['n₁ sin θ₁ = n₂ sin θ₂', 'n₁ cos θ₁ = n₂ cos θ₂', 'n₁ = n₂', 'θ₁ = θ₂'],
        correctAnswer: 0,
        explanation: 'Snell\'s law: n₁ sin θ₁ = n₂ sin θ₂ for light passing between media.',
        difficulty: 'easy',
        topic: 'Refraction'
      },
      {
        id: 'phy241-m-q4',
        question: 'Total internal reflection occurs when:',
        options: ['Light goes from less to more dense medium', 'Angle exceeds critical angle in denser medium', 'Light is absorbed', 'At all angles'],
        correctAnswer: 1,
        explanation: 'TIR occurs when light in a denser medium hits the boundary at an angle greater than the critical angle.',
        difficulty: 'medium',
        topic: 'Refraction'
      },
      {
        id: 'phy241-m-q5',
        question: 'For a converging lens, a real image is formed when the object is:',
        options: ['Inside the focal point', 'At the focal point', 'Beyond the focal point', 'At infinity only'],
        correctAnswer: 2,
        explanation: 'Real, inverted images form when object is beyond the focal point of a converging lens.',
        difficulty: 'medium',
        topic: 'Lenses'
      },
      {
        id: 'phy241-m-q6',
        question: 'The thin lens equation is:',
        options: ['1/f = 1/do + 1/di', 'f = do + di', 'f = do × di', 'f = do - di'],
        correctAnswer: 0,
        explanation: '1/f = 1/do + 1/di, where f = focal length, do = object distance, di = image distance.',
        difficulty: 'easy',
        topic: 'Lenses'
      },
      {
        id: 'phy241-m-q7',
        question: 'Single-slit diffraction produces a central maximum that is:',
        options: ['Same width as others', 'Twice as wide as secondary maxima', 'Narrower than others', 'Absent'],
        correctAnswer: 1,
        explanation: 'The central maximum is twice as wide as the secondary maxima in single-slit diffraction.',
        difficulty: 'medium',
        topic: 'Diffraction'
      },
      {
        id: 'phy241-m-q8',
        question: 'Polarized light has electric field oscillating in:',
        options: ['All directions', 'One plane', 'Circular pattern only', 'No oscillation'],
        correctAnswer: 1,
        explanation: 'Polarized light has E-field confined to one plane. Unpolarized has random orientations.',
        difficulty: 'easy',
        topic: 'Polarization'
      },
      {
        id: 'phy241-m-q9',
        question: 'The Doppler effect for light causes:',
        options: ['Redshift when source approaches', 'Blueshift when source recedes', 'Redshift when source recedes', 'No color change'],
        correctAnswer: 2,
        explanation: 'Receding source → longer wavelength (redshift). Approaching → shorter wavelength (blueshift).',
        difficulty: 'medium',
        topic: 'Doppler Effect'
      },
      {
        id: 'phy241-m-q10',
        question: 'Resolution of optical instruments is limited by:',
        options: ['Diffraction', 'Lens material only', 'Temperature', 'Humidity'],
        correctAnswer: 0,
        explanation: 'Diffraction limits resolution. Smaller apertures cause more diffraction, reducing sharpness.',
        difficulty: 'medium',
        topic: 'Resolution'
      }
    ]
  },

  // ==================== MAT 275 - Differential Equations ====================
  {
    id: 'mat275-midterm',
    title: 'MAT 275 Midterm: Differential Equations',
    courseId: 'mat275',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'mat275-m-q1',
        question: 'A first-order ODE is separable if it can be written as:',
        options: ['dy/dx = f(x) + g(y)', 'dy/dx = f(x)g(y)', 'dy/dx = f(x)/g(y) where g≠0', 'Both B and C'],
        correctAnswer: 3,
        explanation: 'Separable: dy/g(y) = f(x)dx. Variables can be separated to opposite sides.',
        difficulty: 'medium',
        topic: 'First-Order ODEs'
      },
      {
        id: 'mat275-m-q2',
        question: 'The integrating factor for y\' + P(x)y = Q(x) is:',
        options: ['e^∫P(x)dx', 'e^∫Q(x)dx', 'P(x)', '∫P(x)dx'],
        correctAnswer: 0,
        explanation: 'Integrating factor μ(x) = e^∫P(x)dx makes the left side a perfect derivative.',
        difficulty: 'medium',
        topic: 'Linear ODEs'
      },
      {
        id: 'mat275-m-q3',
        question: 'The general solution to y\'\' + y = 0 is:',
        options: ['y = Ae^x + Be^-x', 'y = A cos x + B sin x', 'y = Ax + B', 'y = Ae^x'],
        correctAnswer: 1,
        explanation: 'Characteristic equation r² + 1 = 0 → r = ±i. Complex roots give sin and cos solutions.',
        difficulty: 'medium',
        topic: 'Second-Order ODEs'
      },
      {
        id: 'mat275-m-q4',
        question: 'For y\'\' - 4y = 0, the characteristic roots are:',
        options: ['r = ±1', 'r = ±2', 'r = ±2i', 'r = 0, 4'],
        correctAnswer: 1,
        explanation: 'r² - 4 = 0 → r² = 4 → r = ±2. Solution: y = Ae^2x + Be^-2x.',
        difficulty: 'easy',
        topic: 'Second-Order ODEs'
      },
      {
        id: 'mat275-m-q5',
        question: 'Undetermined coefficients is used for equations with:',
        options: ['Variable coefficients', 'Constant coefficients and specific forcing functions', 'Nonlinear terms', 'Any ODE'],
        correctAnswer: 1,
        explanation: 'Undetermined coefficients works for constant-coefficient ODEs with forcing functions like polynomials, exponentials, sin, cos.',
        difficulty: 'medium',
        topic: 'Nonhomogeneous ODEs'
      },
      {
        id: 'mat275-m-q6',
        question: 'The Laplace transform of f\'(t) is:',
        options: ['sF(s)', 'sF(s) - f(0)', 'F(s)/s', 'f(0)'],
        correctAnswer: 1,
        explanation: 'L{f\'(t)} = sF(s) - f(0). Derivatives become algebraic operations.',
        difficulty: 'medium',
        topic: 'Laplace Transforms'
      },
      {
        id: 'mat275-m-q7',
        question: 'L{e^at} equals:',
        options: ['1/(s-a)', '1/(s+a)', 's/(s-a)', 'a/s'],
        correctAnswer: 0,
        explanation: 'L{e^at} = 1/(s-a) for s > a. This is a fundamental Laplace transform.',
        difficulty: 'easy',
        topic: 'Laplace Transforms'
      },
      {
        id: 'mat275-m-q8',
        question: 'A system of ODEs dx/dt = Ax has solutions involving:',
        options: ['Eigenvalues and eigenvectors of A', 'Determinant only', 'Trace only', 'Random vectors'],
        correctAnswer: 0,
        explanation: 'Solutions are x(t) = Σ cᵢe^λᵢt vᵢ where λᵢ are eigenvalues and vᵢ eigenvectors.',
        difficulty: 'hard',
        topic: 'Systems of ODEs'
      },
      {
        id: 'mat275-m-q9',
        question: 'The equilibrium of y\' = f(y) is stable if:',
        options: ['f\'(y*) > 0', 'f\'(y*) < 0', 'f\'(y*) = 0', 'f(y*) > 0'],
        correctAnswer: 1,
        explanation: 'At equilibrium y*, stability requires f\'(y*) < 0 (perturbations decay back to equilibrium).',
        difficulty: 'medium',
        topic: 'Stability'
      },
      {
        id: 'mat275-m-q10',
        question: 'The Wronskian of two solutions y₁, y₂ is used to check:',
        options: ['Stability', 'Linear independence', 'Convergence', 'Boundedness'],
        correctAnswer: 1,
        explanation: 'W(y₁, y₂) ≠ 0 confirms the solutions are linearly independent (form a fundamental set).',
        difficulty: 'medium',
        topic: 'Second-Order ODEs'
      }
    ]
  }
];

export const getTestsByCourse = (courseId: string): PracticeTest[] => {
  return practiceTests.filter(test => test.courseId === courseId);
};

export const getTestById = (testId: string): PracticeTest | undefined => {
  return practiceTests.find(test => test.id === testId);
};
