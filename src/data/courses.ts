import { Course, Subject } from '@/types/course';

export const subjects: Subject[] = [
  {
    id: 'math',
    name: 'Mathematics',
    color: 'from-blue-500 to-blue-600',
    icon: '📐',
    description: 'Core mathematics courses for engineering'
  },
  {
    id: 'physics',
    name: 'Physics',
    color: 'from-purple-500 to-purple-600',
    icon: '⚡',
    description: 'Fundamental physics principles and applications'
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    color: 'from-pink-500 to-pink-600',
    icon: '🧪',
    description: 'Chemical principles for engineering students'
  }
];

export const courses: Course[] = [
  {
    id: 'calc1',
    title: 'Calculus I',
    code: 'MAT 265',
    subject: 'math',
    description: 'Introduction to differential and integral calculus',
    notes: `Welcome to Calculus 1, MAT 265. This is one of the most fundamental courses you'll take in your engineering journey.

Let me explain what calculus is all about. Calculus is the mathematics of change. It helps us understand how things vary and accumulate over time. Think of it as a powerful tool that lets you analyze everything from the trajectory of a rocket to the growth rate of a population.

We'll cover three main areas in this course.

First, limits and continuity. A limit is basically asking: what value does a function approach as we get closer and closer to a specific point? This might sound abstract, but it's crucial. For example, imagine you're driving a car and gradually slowing down. The limit would tell us what speed you're approaching, even if you never quite reach it. Continuity means a function has no sudden jumps or breaks - like a smooth road versus one with potholes.

Second, derivatives. This is where things get really interesting. The derivative measures the rate of change. If you have a position versus time graph, the derivative tells you the velocity - how fast your position is changing. We have several rules to find derivatives: the power rule for terms like x squared or x cubed, the product rule for when you're multiplying functions together, the quotient rule for division, and the chain rule for composite functions. These are your toolkit for analyzing change.

The power rule is probably the simplest. To find the derivative of x to the n, you bring down the exponent as a coefficient and reduce the exponent by one. So the derivative of x squared becomes 2x, and x cubed becomes 3x squared.

Third, integrals. If derivatives measure rates of change, integrals measure accumulation. Think of it this way: if velocity is the derivative of position, then position is the integral of velocity. Integrals let us calculate areas under curves, total distances traveled, and volumes of complex shapes. The Fundamental Theorem of Calculus beautifully connects derivatives and integrals - it tells us that integration and differentiation are inverse operations.

Remember, calculus isn't just about memorizing formulas. It's about understanding how to model real-world problems mathematically. Whether you're designing bridges, analyzing circuits, or optimizing manufacturing processes, calculus will be your foundation.`,
    examples: [
      {
        id: 'calc1-ex1',
        title: 'Finding Derivatives - Worked Example',
        content: 'Let\'s work through a practical example of finding a derivative. We have the function f of x equals 3x squared plus 2x minus 5. Our goal is to find f prime of x, which represents the rate of change of this function.\n\nHere\'s how we solve it step by step. First, look at the term 3x squared. Using the power rule, we bring down the exponent 2 and multiply it by the coefficient 3, giving us 6. Then we reduce the exponent by 1, so x squared becomes x to the first power, which is just x. This gives us 6x.\n\nNext, consider 2x. The exponent here is 1, though it\'s not written. Applying the power rule: 2 times 1 gives us 2, and x to the power of 1 minus 1 is x to the zero, which equals 1. So this term becomes simply 2.\n\nFinally, the constant term negative 5. Here\'s an important rule: the derivative of any constant is always zero. Why? Because constants don\'t change, and derivatives measure change.\n\nPutting it all together, the derivative f prime of x equals 6x plus 2. This tells us that at any point x, the function is changing at a rate of 6x plus 2. For example, at x equals 1, the rate of change is 8, and at x equals 2, it\'s 14.'
      },
      {
        id: 'calc1-ex2',
        title: 'Evaluating Integrals - Worked Example',
        content: 'Now let\'s look at integration, which is the reverse process of differentiation. We want to evaluate the integral of 2x plus 3 with respect to x.\n\nIntegration is about finding the antiderivative - what function, when differentiated, gives us 2x plus 3? Let\'s work through each term.\n\nFor the integral of 2x: we know that the derivative of x squared is 2x. So the integral of 2x is x squared. You can think of it as reversing the power rule - we increase the exponent by 1 to get x squared, then divide by the new exponent, but since 2 divided by 2 equals 1, we just get x squared.\n\nFor the integral of 3: the derivative of 3x is 3, so the integral of 3 is 3x.\n\nHere\'s something crucial: when we integrate, we must add a constant C at the end. Why? Because when we differentiate, constants disappear. So when we integrate, there could have been any constant originally. This C represents all possible constants.\n\nOur final answer is x squared plus 3x plus C. If we were to differentiate this answer, we\'d get back 2x plus 3, confirming our integration is correct. This process of checking by differentiating is a great way to verify your integration work.'
      }
    ]
  },
  {
    id: 'calc2',
    title: 'Calculus II',
    code: 'MAT 266',
    subject: 'math',
    description: 'Advanced integration techniques and series',
    notes: `# Calculus II - MAT 266

## Course Overview
Advanced calculus covering integration techniques, sequences, series, and parametric equations.

## Key Topics

### 1. Integration Techniques
- Integration by parts
- Trigonometric substitution
- Partial fractions
- Improper integrals

### 2. Sequences and Series
- Convergence tests
- Power series
- Taylor and Maclaurin series

### 3. Parametric Equations
- Parametric curves
- Arc length
- Surface area`,
    examples: [
      {
        id: 'calc2-ex1',
        title: 'Integration by Parts',
        content: 'Example: ∫x·e^x dx\n\nSolution: Using u = x, dv = e^x dx\ndu = dx, v = e^x\n\n∫x·e^x dx = x·e^x - ∫e^x dx = x·e^x - e^x + C = e^x(x-1) + C'
      }
    ]
  },
  {
    id: 'linear-algebra',
    title: 'Linear Algebra',
    code: 'MAT 342',
    subject: 'math',
    description: 'Matrices, vector spaces, and linear transformations',
    notes: `# Linear Algebra - MAT 342

## Course Overview
Study of vector spaces, matrices, and linear transformations.

## Key Topics

### 1. Matrices and Systems
- Matrix operations
- Gaussian elimination
- Matrix inverse
- Determinants

### 2. Vector Spaces
- Linear independence
- Basis and dimension
- Eigenvalues and eigenvectors

### 3. Linear Transformations
- Kernel and range
- Matrix representations
- Change of basis`,
    examples: [
      {
        id: 'la-ex1',
        title: 'Matrix Multiplication',
        content: 'Example: Multiply matrices A and B\n\nA = [1 2]\n    [3 4]\n\nB = [5 6]\n    [7 8]\n\nA·B = [1·5+2·7  1·6+2·8] = [19 22]\n      [3·5+4·7  3·6+4·8]   [43 50]'
      }
    ]
  },
  {
    id: 'physics1',
    title: 'Physics I: Mechanics',
    code: 'PHY 121',
    subject: 'physics',
    description: 'Classical mechanics, motion, and forces',
    notes: `# Physics I: Mechanics - PHY 121

## Course Overview
Introduction to classical mechanics including kinematics, dynamics, and energy.

## Key Topics

### 1. Kinematics
- Position, velocity, acceleration
- Motion in 1D and 2D
- Projectile motion

### 2. Newton's Laws
- First Law (Inertia)
- Second Law (F = ma)
- Third Law (Action-Reaction)
- Applications to real systems

### 3. Energy and Momentum
- Work and kinetic energy
- Potential energy
- Conservation of energy
- Conservation of momentum

## Important Formulas
- F = ma
- KE = ½mv²
- PE = mgh
- p = mv`,
    examples: [
      {
        id: 'phys1-ex1',
        title: 'Projectile Motion',
        content: 'Example: A ball is thrown at 20 m/s at 30° angle. Find max height.\n\nSolution:\nv₀ = 20 m/s, θ = 30°\nv₀y = v₀·sin(θ) = 20·sin(30°) = 10 m/s\n\nMax height: h = v₀y²/(2g) = 10²/(2·9.8) = 5.1 m'
      },
      {
        id: 'phys1-ex2',
        title: 'Newton\'s Second Law',
        content: 'Example: A 5kg object experiences 20N force. Find acceleration.\n\nSolution:\nF = ma\n20 = 5·a\na = 4 m/s²'
      }
    ]
  },
  {
    id: 'physics2',
    title: 'Physics II: E&M',
    code: 'PHY 122',
    subject: 'physics',
    description: 'Electricity, magnetism, and waves',
    notes: `# Physics II: Electricity & Magnetism - PHY 122

## Course Overview
Study of electric and magnetic fields, circuits, and electromagnetic waves.

## Key Topics

### 1. Electrostatics
- Electric charge and force
- Electric fields
- Gauss's Law
- Electric potential

### 2. Circuits
- Current and resistance
- Ohm's Law
- Series and parallel circuits
- Kirchhoff's rules

### 3. Magnetism
- Magnetic fields
- Lorentz force
- Faraday's Law
- Electromagnetic induction`,
    examples: [
      {
        id: 'phys2-ex1',
        title: 'Ohm\'s Law',
        content: 'Example: Find current in a 12V circuit with 4Ω resistance.\n\nSolution:\nV = IR\n12 = I·4\nI = 3 A'
      }
    ]
  },
  {
    id: 'chem1',
    title: 'General Chemistry I',
    code: 'CHM 113',
    subject: 'chemistry',
    description: 'Atomic structure, bonding, and reactions',
    notes: `# General Chemistry I - CHM 113

## Course Overview
Introduction to chemistry covering atomic structure, chemical bonding, and stoichiometry.

## Key Topics

### 1. Atomic Structure
- Atomic theory
- Electron configuration
- Periodic table trends
- Quantum numbers

### 2. Chemical Bonding
- Ionic bonds
- Covalent bonds
- Lewis structures
- VSEPR theory

### 3. Stoichiometry
- Mole concept
- Balancing equations
- Limiting reagents
- Percent yield

## Important Concepts
- Avogadro's number: 6.022 × 10²³
- Molar mass calculations
- Empirical vs molecular formulas`,
    examples: [
      {
        id: 'chem1-ex1',
        title: 'Balancing Equations',
        content: 'Example: Balance H₂ + O₂ → H₂O\n\nSolution:\n2H₂ + O₂ → 2H₂O\n\nCheck:\nH: 4 = 4 ✓\nO: 2 = 2 ✓'
      },
      {
        id: 'chem1-ex2',
        title: 'Mole Calculations',
        content: 'Example: How many moles in 18g of water (H₂O)?\n\nSolution:\nMolar mass of H₂O = 18 g/mol\nmoles = 18g / 18g/mol = 1 mol'
      }
    ]
  },
  {
    id: 'chem2',
    title: 'General Chemistry II',
    code: 'CHM 114',
    subject: 'chemistry',
    description: 'Thermodynamics, kinetics, and equilibrium',
    notes: `# General Chemistry II - CHM 114

## Course Overview
Advanced chemistry covering thermodynamics, chemical kinetics, and equilibrium.

## Key Topics

### 1. Thermodynamics
- Enthalpy and entropy
- Gibbs free energy
- Spontaneity
- Calorimetry

### 2. Chemical Kinetics
- Reaction rates
- Rate laws
- Activation energy
- Catalysts

### 3. Chemical Equilibrium
- Equilibrium constant
- Le Chatelier's Principle
- Acid-base equilibria
- Solubility equilibria`,
    examples: [
      {
        id: 'chem2-ex1',
        title: 'Equilibrium Constant',
        content: 'Example: For reaction aA + bB ⇌ cC + dD\n\nK = [C]^c[D]^d / [A]^a[B]^b\n\nIf K > 1: Products favored\nIf K < 1: Reactants favored'
      }
    ]
  }
];
