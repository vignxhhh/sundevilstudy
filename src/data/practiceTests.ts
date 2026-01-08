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
  }
];

export const getTestsByCourse = (courseId: string): PracticeTest[] => {
  return practiceTests.filter(test => test.courseId === courseId);
};

export const getTestById = (testId: string): PracticeTest | undefined => {
  return practiceTests.find(test => test.id === testId);
};
