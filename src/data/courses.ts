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
    notes: `# Calculus I - MAT 265

## Course Overview
This course covers the fundamental concepts of calculus including limits, derivatives, and integrals.

## Key Topics

### 1. Limits and Continuity
- Understanding limits
- Continuity of functions
- Limit laws and theorems

### 2. Derivatives
- Definition of derivative
- Power rule, product rule, quotient rule
- Chain rule
- Implicit differentiation
- Applications: optimization, related rates

### 3. Integrals
- Antiderivatives
- Definite and indefinite integrals
- Fundamental Theorem of Calculus
- Integration techniques

## Important Formulas
- Power Rule: d/dx(x^n) = nx^(n-1)
- Chain Rule: d/dx[f(g(x))] = f'(g(x)) · g'(x)
- Fundamental Theorem: ∫[a,b] f(x)dx = F(b) - F(a)`,
    examples: [
      {
        id: 'calc1-ex1',
        title: 'Finding Derivatives',
        content: 'Example: Find the derivative of f(x) = 3x² + 2x - 5\n\nSolution:\nf\'(x) = 6x + 2\n\nStep-by-step:\n1. Apply power rule to 3x²: 3·2·x^(2-1) = 6x\n2. Apply power rule to 2x: 2·1·x^(1-1) = 2\n3. Derivative of constant -5 is 0\n4. Combine: 6x + 2'
      },
      {
        id: 'calc1-ex2',
        title: 'Evaluating Integrals',
        content: 'Example: Evaluate ∫(2x + 3)dx\n\nSolution:\n∫(2x + 3)dx = x² + 3x + C\n\nStep-by-step:\n1. ∫2x dx = 2·(x²/2) = x²\n2. ∫3 dx = 3x\n3. Add constant of integration C\n4. Result: x² + 3x + C'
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
