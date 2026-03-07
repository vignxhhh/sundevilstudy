import { Course } from '@/types/course';

export const newCourses: Course[] = [
  // ==================== MATHEMATICS ====================
  {
    id: 'mat-211',
    title: 'Mathematics for Business Analysis',
    code: 'MAT 211',
    subject: 'math',
    description: 'Mathematical methods for business including linear systems, optimization, and probability',
    chapters: [
      {
        id: 'mat211-ch1', number: 1, title: 'Linear Systems and Matrices', duration: '3hr',
        topics: [
          {
            id: 'mat211-ch1-t1', number: '1.1', title: 'Systems of Linear Equations',
            lessons: [
              { id: 'mat211-l1', title: 'Solving 2×2 and 3×3 Systems', duration: '14 min', type: 'lesson',
                content: 'Systems of linear equations arise in many business contexts — supply and demand equilibrium, resource allocation, and portfolio balancing. A system of two equations in two unknowns can be solved by substitution or elimination. For larger systems we use matrices and Gaussian elimination.\n\nThe key idea is to reduce the system to row-echelon form by performing elementary row operations: swapping rows, multiplying a row by a nonzero scalar, and adding a multiple of one row to another. Once in this form, back-substitution gives the solution.\n\nA system can have exactly one solution, infinitely many solutions, or no solution at all. The determinant of the coefficient matrix tells us which case we are in: a nonzero determinant means a unique solution exists.',
                keyPoints: ['Elimination reduces a system to triangular form', 'Back-substitution yields the solution', 'Determinant ≠ 0 ⟹ unique solution'] },
              { id: 'mat211-l2', title: 'Matrix Operations and Inverses', duration: '16 min', type: 'lesson',
                content: 'Matrices let us represent and manipulate entire systems of equations at once. Two matrices can be added if they have the same dimensions, and multiplied if the number of columns in the first equals the number of rows in the second.\n\nThe inverse of a square matrix A, denoted A⁻¹, satisfies AA⁻¹ = I. If A is invertible we can solve AX = B simply as X = A⁻¹B. Finding the inverse can be done via the augmented-matrix method: place the identity matrix alongside A and row-reduce until the left side becomes the identity — the right side is then A⁻¹.\n\nNot every matrix has an inverse. A matrix is singular (non-invertible) when its determinant is zero.',
                keyPoints: ['Matrix multiplication is not commutative', 'A⁻¹ exists only when det(A) ≠ 0', 'AX = B ⟹ X = A⁻¹B'] }
            ]
          },
          {
            id: 'mat211-ch1-t2', number: '1.2', title: 'Linear Programming',
            lessons: [
              { id: 'mat211-l3', title: 'Graphical Method for LP', duration: '12 min', type: 'lesson',
                content: 'Linear programming (LP) optimizes a linear objective function subject to linear inequality constraints. In two variables we can solve graphically: plot the constraint lines, shade the feasible region, then evaluate the objective at each corner point. The optimal value always occurs at a vertex of the feasible region.\n\nSteps: 1) Write constraints as equalities and graph the lines. 2) Determine which side of each line is feasible. 3) Identify the intersection polygon. 4) Compute the objective at every vertex. 5) The largest (or smallest) value is optimal.\n\nFor problems with more variables, the simplex algorithm extends this idea systematically.',
                keyPoints: ['Optimal solution is at a vertex of the feasible region', 'Graphical method works for 2-variable problems', 'Simplex extends to higher dimensions'] }
            ]
          }
        ]
      },
      {
        id: 'mat211-ch2', number: 2, title: 'Probability and Statistics for Business', duration: '2hr',
        topics: [
          {
            id: 'mat211-ch2-t1', number: '2.1', title: 'Basic Probability',
            lessons: [
              { id: 'mat211-l4', title: 'Probability Rules and Conditional Probability', duration: '15 min', type: 'lesson',
                content: 'Probability assigns a number between 0 and 1 to each event describing how likely it is to occur. The complement rule says P(A\') = 1 − P(A). The addition rule for two events is P(A ∪ B) = P(A) + P(B) − P(A ∩ B).\n\nConditional probability P(A|B) = P(A ∩ B)/P(B) tells us the probability of A given that B has occurred. Two events are independent when P(A|B) = P(A). Bayes\' theorem lets us reverse the conditioning: P(B|A) = P(A|B)P(B)/P(A).\n\nThese concepts are essential in market analysis, quality control, risk assessment, and decision trees.',
                keyPoints: ['P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', 'Independence: P(A ∩ B) = P(A)·P(B)', 'Bayes\' theorem reverses conditional probability'] }
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'mat-342',
    title: 'Linear Algebra',
    code: 'MAT 342',
    subject: 'math',
    description: 'Vector spaces, linear transformations, eigenvalues and eigenvectors, and applications',
    chapters: [
      {
        id: 'mat342-ch1', number: 1, title: 'Vector Spaces', duration: '4hr',
        topics: [
          {
            id: 'mat342-ch1-t1', number: '1.1', title: 'Vectors and Subspaces',
            lessons: [
              { id: 'mat342-l1', title: 'Vectors in Rⁿ', duration: '14 min', type: 'lesson',
                content: 'A vector in Rⁿ is an ordered list of n real numbers. We can add vectors component-wise and multiply them by scalars. These two operations satisfy eight axioms that define a vector space.\n\nA subspace is a subset of a vector space that is itself a vector space — it must contain the zero vector and be closed under addition and scalar multiplication. The span of a set of vectors is the smallest subspace containing them: all possible linear combinations.\n\nLinear independence means no vector in the set can be written as a combination of the others. A basis is a linearly independent spanning set, and its size is the dimension of the space.',
                keyPoints: ['Vector space axioms: closure, associativity, identity, inverses, distributivity', 'Span = set of all linear combinations', 'Dimension = size of any basis'] },
              { id: 'mat342-l2', title: 'Null Space and Column Space', duration: '16 min', type: 'lesson',
                content: 'For a matrix A, the null space N(A) is the set of all vectors x such that Ax = 0. It is always a subspace of Rⁿ. The column space C(A) is the span of A\'s columns — it is a subspace of Rᵐ.\n\nThe rank of A equals the dimension of C(A), and the nullity equals the dimension of N(A). The rank-nullity theorem states rank + nullity = n (number of columns).\n\nTo find the null space, row-reduce A and express the free variables in terms of themselves. To find the column space, the pivot columns of A form a basis.',
                keyPoints: ['N(A) = solutions to Ax = 0', 'C(A) = span of columns', 'Rank + Nullity = number of columns'] }
            ]
          }
        ]
      },
      {
        id: 'mat342-ch2', number: 2, title: 'Eigenvalues and Eigenvectors', duration: '3hr',
        topics: [
          {
            id: 'mat342-ch2-t1', number: '2.1', title: 'Eigenvalue Problems',
            lessons: [
              { id: 'mat342-l3', title: 'Finding Eigenvalues and Eigenvectors', duration: '18 min', type: 'lesson',
                content: 'An eigenvector of A is a nonzero vector v such that Av = λv for some scalar λ (the eigenvalue). Geometrically, A stretches v by the factor λ without changing its direction.\n\nTo find eigenvalues, solve det(A − λI) = 0. This characteristic equation is a polynomial of degree n in λ. Once eigenvalues are found, substitute each back into (A − λI)v = 0 and solve for the eigenvectors.\n\nEigenvalues are fundamental in stability analysis, vibrations, quantum mechanics, Google\'s PageRank algorithm, and principal component analysis (PCA) in data science.',
                keyPoints: ['Av = λv defines eigenvalues and eigenvectors', 'Characteristic equation: det(A − λI) = 0', 'Applications: stability, PCA, PageRank'],
                flashcards: [
                  { id: 'mat342-fc1', front: 'What equation defines eigenvalues?', back: 'det(A − λI) = 0 (the characteristic equation)' },
                  { id: 'mat342-fc2', front: 'What is the geometric meaning of an eigenvector?', back: 'A direction that is only scaled (not rotated) by the transformation A' }
                ] }
            ]
          },
          {
            id: 'mat342-ch2-t2', number: '2.2', title: 'Diagonalization',
            lessons: [
              { id: 'mat342-l4', title: 'Diagonalizing a Matrix', duration: '15 min', type: 'lesson',
                content: 'A matrix A is diagonalizable if there exists an invertible matrix P such that P⁻¹AP = D, where D is diagonal. The columns of P are eigenvectors of A, and the diagonal entries of D are the corresponding eigenvalues.\n\nDiagonalization is powerful because computing powers of diagonal matrices is trivial: Dᵏ has the k-th powers of the diagonal entries. So Aᵏ = P Dᵏ P⁻¹, which is useful for solving systems of differential equations and recurrence relations.\n\nNot every matrix is diagonalizable. A sufficient condition is that A has n linearly independent eigenvectors. This is guaranteed when all eigenvalues are distinct.',
                keyPoints: ['P⁻¹AP = D when P contains eigenvectors', 'Aᵏ = P Dᵏ P⁻¹ makes powers easy', 'Distinct eigenvalues ⟹ diagonalizable'] }
            ]
          }
        ]
      }
    ]
  },

  // ==================== PHYSICS ====================
  {
    id: 'phy-241',
    title: 'University Physics III',
    code: 'PHY 241',
    subject: 'physics',
    description: 'Optics, modern physics, thermodynamics, and waves',
    chapters: [
      {
        id: 'phy241-ch1', number: 1, title: 'Wave Optics', duration: '3hr',
        topics: [
          {
            id: 'phy241-ch1-t1', number: '1.1', title: 'Interference and Diffraction',
            lessons: [
              { id: 'phy241-l1', title: 'Young\'s Double-Slit Experiment', duration: '16 min', type: 'lesson',
                content: 'When coherent light passes through two narrow slits, it produces an interference pattern of bright and dark fringes on a screen. Bright fringes occur where the path difference is a whole number of wavelengths: d sin θ = mλ. Dark fringes occur at half-wavelength offsets: d sin θ = (m + ½)λ.\n\nThe fringe spacing depends on the wavelength λ, slit separation d, and distance L to the screen: Δy ≈ λL/d. This experiment was historically crucial because it demonstrated the wave nature of light, challenging Newton\'s particle theory.\n\nIn engineering, interference principles are used in anti-reflective coatings, fiber optic sensors, and interferometric measurement techniques.',
                keyPoints: ['Bright fringes: d sin θ = mλ', 'Dark fringes: d sin θ = (m+½)λ', 'Fringe spacing Δy ≈ λL/d'] },
              { id: 'phy241-l2', title: 'Single-Slit Diffraction', duration: '14 min', type: 'lesson',
                content: 'When light passes through a single slit of width a, it spreads out and creates a diffraction pattern. The condition for dark fringes (minima) is a sin θ = mλ where m = ±1, ±2, …. The central maximum is twice as wide as the other maxima.\n\nDiffraction limits the resolution of optical instruments. The Rayleigh criterion states that two point sources are just resolvable when the central maximum of one falls on the first minimum of the other: sin θ ≈ 1.22 λ/D for a circular aperture of diameter D.\n\nThis is why telescopes need large apertures and why electron microscopes can resolve finer details than optical microscopes.',
                keyPoints: ['Dark fringes: a sin θ = mλ', 'Central max is twice as wide as side maxima', 'Rayleigh criterion: θ_min ≈ 1.22λ/D'] }
            ]
          }
        ]
      },
      {
        id: 'phy241-ch2', number: 2, title: 'Modern Physics', duration: '3hr',
        topics: [
          {
            id: 'phy241-ch2-t1', number: '2.1', title: 'Quantum Foundations',
            lessons: [
              { id: 'phy241-l3', title: 'Photoelectric Effect and Photons', duration: '15 min', type: 'lesson',
                content: 'The photoelectric effect shows that light can eject electrons from a metal surface. Classical wave theory predicted that brighter light should always eject electrons, but experiments showed that below a threshold frequency, no electrons are ejected regardless of intensity.\n\nEinstein resolved this by proposing that light consists of photons, each carrying energy E = hf, where h is Planck\'s constant. An electron is ejected only if the photon energy exceeds the work function φ: K_max = hf − φ.\n\nThis was pivotal evidence for quantum mechanics and earned Einstein the Nobel Prize. Today, the photoelectric effect is used in solar cells, photodetectors, and night vision devices.',
                keyPoints: ['E = hf for each photon', 'K_max = hf − φ', 'Below threshold frequency, no emission occurs'] },
              { id: 'phy241-l4', title: 'Wave-Particle Duality', duration: '14 min', type: 'lesson',
                content: 'De Broglie proposed that all matter has wave-like properties with wavelength λ = h/p, where p is momentum. Electrons passing through a crystal lattice produce diffraction patterns, confirming this hypothesis.\n\nThis duality means that at the quantum scale, objects are neither purely particles nor purely waves — they exhibit both behaviors depending on the experiment. The Heisenberg uncertainty principle is a consequence: Δx · Δp ≥ ℏ/2.\n\nEngineering applications include electron microscopy, semiconductor physics, and quantum computing.',
                keyPoints: ['de Broglie wavelength: λ = h/p', 'Electrons exhibit diffraction', 'Uncertainty principle: Δx·Δp ≥ ℏ/2'] }
            ]
          }
        ]
      }
    ]
  },

  // ==================== CHEMISTRY ====================
  {
    id: 'chm-233',
    title: 'Organic Chemistry I',
    code: 'CHM 233',
    subject: 'chemistry',
    description: 'Structure, bonding, reactions, and mechanisms of organic compounds',
    chapters: [
      {
        id: 'chm233-ch1', number: 1, title: 'Structure and Bonding', duration: '3hr',
        topics: [
          {
            id: 'chm233-ch1-t1', number: '1.1', title: 'Covalent Bonding and Hybridization',
            lessons: [
              { id: 'chm233-l1', title: 'sp³, sp², and sp Hybridization', duration: '16 min', type: 'lesson',
                content: 'Organic chemistry is the study of carbon-based compounds. Carbon forms four bonds because it has four valence electrons. The geometry of those bonds depends on hybridization.\n\nIn sp³ hybridization, carbon mixes one s and three p orbitals to form four equivalent sp³ orbitals arranged tetrahedrally (109.5° bond angles). This occurs in methane (CH₄) and all single-bonded carbons.\n\nIn sp² hybridization, one p orbital remains unhybridized, available for a π bond. The three sp² orbitals are trigonal planar (120°). This occurs in ethylene (C₂H₄) and all double-bonded carbons.\n\nIn sp hybridization, two p orbitals remain for two π bonds. The two sp orbitals are linear (180°). This occurs in acetylene (C₂H₂) and all triple-bonded carbons.',
                keyPoints: ['sp³: tetrahedral, 109.5°, single bonds', 'sp²: trigonal planar, 120°, double bonds', 'sp: linear, 180°, triple bonds'] },
              { id: 'chm233-l2', title: 'Electronegativity and Polarity', duration: '12 min', type: 'lesson',
                content: 'Electronegativity measures an atom\'s ability to attract shared electrons. In the periodic table, it generally increases going up and to the right (fluorine is most electronegative at 4.0).\n\nWhen two bonded atoms have different electronegativities, the bond is polar — electrons are pulled toward the more electronegative atom, creating partial charges (δ+ and δ−). This polarity affects physical properties like boiling point and solubility.\n\nMolecular polarity depends on both bond polarity and geometry. CO₂ has polar bonds but is nonpolar overall because its linear geometry causes the dipoles to cancel. Water has polar bonds and a bent geometry, so it is polar.',
                keyPoints: ['EN increases up and to the right', 'Polar bonds have δ+ and δ−', 'Molecular polarity depends on geometry'] }
            ]
          }
        ]
      },
      {
        id: 'chm233-ch2', number: 2, title: 'Alkanes and Stereochemistry', duration: '3hr',
        topics: [
          {
            id: 'chm233-ch2-t1', number: '2.1', title: 'Conformations and Isomers',
            lessons: [
              { id: 'chm233-l3', title: 'Newman Projections and Conformational Analysis', duration: '15 min', type: 'lesson',
                content: 'Rotation about C–C single bonds creates different conformations. Newman projections view a bond end-on: the front carbon is a dot, the rear carbon is a circle. Substituents radiate from each.\n\nThe staggered conformation has substituents 60° apart and is lower energy. The eclipsed conformation has substituents aligned and is higher energy due to torsional strain. For butane, the anti conformation (large groups 180° apart) is most stable, while the gauche conformation (60° apart) has steric strain.\n\nUnderstanding conformations is critical for predicting the shapes of larger molecules like cyclohexane, where chair and boat conformations differ significantly in stability.',
                keyPoints: ['Staggered < eclipsed in energy', 'Anti is most stable for butane', 'Chair conformation is most stable for cyclohexane'] },
              { id: 'chm233-l4', title: 'Chirality and Enantiomers', duration: '18 min', type: 'lesson',
                content: 'A chiral molecule is non-superimposable on its mirror image, like left and right hands. The most common cause of chirality is a carbon bonded to four different groups (a stereocenter).\n\nEnantiomers are mirror-image isomers. They have identical physical properties (boiling point, solubility) except they rotate plane-polarized light in opposite directions. A 50:50 mixture (racemic mixture) shows no net rotation.\n\nThe R/S system assigns absolute configuration: rank the four substituents by atomic number using Cahn-Ingold-Prelog rules, view from opposite the lowest-priority group, and determine if the ranking goes clockwise (R) or counterclockwise (S).\n\nChirality is critical in pharmacology — enantiomers of a drug can have completely different biological effects.',
                keyPoints: ['Four different substituents → stereocenter', 'Enantiomers are non-superimposable mirror images', 'R/S assignment via Cahn-Ingold-Prelog rules'] }
            ]
          }
        ]
      }
    ]
  },

  // ==================== COMPUTER SCIENCE ====================
  {
    id: 'cse-340',
    title: 'Principles of Programming Languages',
    code: 'CSE 340',
    subject: 'cse',
    description: 'Formal languages, parsing, type systems, and programming paradigms',
    chapters: [
      {
        id: 'cse340-ch1', number: 1, title: 'Lexical and Syntax Analysis', duration: '3hr',
        topics: [
          {
            id: 'cse340-ch1-t1', number: '1.1', title: 'Regular Expressions and Finite Automata',
            lessons: [
              { id: 'cse340-l1', title: 'Regular Languages and Tokenization', duration: '16 min', type: 'lesson',
                content: 'Programming languages are defined by formal grammars. The first stage of compilation is lexical analysis (scanning), which converts source code into tokens. Tokens are classified by patterns described by regular expressions.\n\nA regular expression over an alphabet Σ uses concatenation, union (|), and Kleene star (*). For example, [a-z][a-z0-9]* matches identifiers starting with a letter.\n\nEach regular expression has an equivalent finite automaton (FA). A deterministic FA (DFA) has exactly one transition per symbol per state, making it efficient to implement. A nondeterministic FA (NFA) can have multiple transitions and is easier to construct. The subset construction algorithm converts any NFA to a DFA.',
                keyPoints: ['Lexer converts source code → tokens', 'Regular expressions define token patterns', 'NFA → DFA via subset construction'] },
              { id: 'cse340-l2', title: 'Context-Free Grammars and Parsing', duration: '18 min', type: 'lesson',
                content: 'While regular expressions handle tokens, the syntax of a programming language is described by context-free grammars (CFGs). A CFG has productions like E → E + T | T, which define how language constructs can be composed.\n\nParsing determines if a token stream matches a grammar and builds a parse tree. Top-down (recursive descent, LL) parsing starts from the start symbol and expands productions. Bottom-up (LR, LALR) parsing starts from tokens and reduces to the start symbol.\n\nAmbiguity arises when a string has multiple parse trees. For example, E → E + E can parse 1+2+3 in two ways. We resolve ambiguity by specifying precedence and associativity rules.',
                keyPoints: ['CFGs describe language syntax', 'Top-down vs bottom-up parsing', 'Ambiguity resolved by precedence/associativity'] }
            ]
          }
        ]
      },
      {
        id: 'cse340-ch2', number: 2, title: 'Type Systems and Semantics', duration: '2hr',
        topics: [
          {
            id: 'cse340-ch2-t1', number: '2.1', title: 'Static vs Dynamic Typing',
            lessons: [
              { id: 'cse340-l3', title: 'Type Checking and Type Inference', duration: '15 min', type: 'lesson',
                content: 'A type system assigns types to expressions and checks consistency. Static typing (C, Java) checks types at compile time, catching errors early. Dynamic typing (Python, JavaScript) checks at runtime, offering flexibility.\n\nType inference lets the compiler deduce types without explicit annotations. In ML and Haskell, the Hindley-Milner algorithm infers the most general type for any expression. For example, given f x = x + 1, the compiler infers f : int → int.\n\nStrong vs weak typing is orthogonal to static vs dynamic. Strong typing (Python) prevents implicit type coercions, while weak typing (C) allows them. Each combination has trade-offs in safety, performance, and developer experience.',
                keyPoints: ['Static typing catches errors at compile time', 'Type inference deduces types automatically', 'Strong typing prevents implicit coercions'] }
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'cse-360',
    title: 'Introduction to Software Engineering',
    code: 'CSE 360',
    subject: 'cse',
    description: 'Software development lifecycle, agile methods, testing, and project management',
    chapters: [
      {
        id: 'cse360-ch1', number: 1, title: 'Software Development Lifecycle', duration: '3hr',
        topics: [
          {
            id: 'cse360-ch1-t1', number: '1.1', title: 'Development Models',
            lessons: [
              { id: 'cse360-l1', title: 'Waterfall vs Agile', duration: '14 min', type: 'lesson',
                content: 'The waterfall model proceeds linearly through phases: requirements, design, implementation, testing, deployment, and maintenance. Each phase must be completed before the next begins. This works well for well-understood projects with stable requirements.\n\nAgile methods (Scrum, Kanban, XP) embrace iterative development in short sprints (1-4 weeks). Each sprint produces a working increment of the product. Requirements evolve through collaboration between cross-functional teams and stakeholders.\n\nScrum defines three roles: Product Owner (manages backlog), Scrum Master (facilitates process), and Development Team. Key ceremonies include sprint planning, daily standups, sprint review, and retrospective.\n\nModern software engineering often uses a hybrid approach, applying agile principles with appropriate documentation and planning.',
                keyPoints: ['Waterfall: sequential phases, stable requirements', 'Agile: iterative sprints, evolving requirements', 'Scrum roles: PO, SM, Dev Team'] },
              { id: 'cse360-l2', title: 'Requirements Engineering', duration: '12 min', type: 'lesson',
                content: 'Requirements engineering is the process of eliciting, analyzing, specifying, and validating what a software system should do. Functional requirements describe what the system does (e.g., "users can log in"). Non-functional requirements describe quality attributes (performance, security, usability).\n\nUser stories are a common format in agile: "As a [role], I want [feature], so that [benefit]." They are prioritized in a product backlog and refined before each sprint.\n\nRequirements must be testable, unambiguous, and traceable. Traceability matrices link requirements to design elements, code, and test cases, ensuring nothing is missed.',
                keyPoints: ['Functional vs non-functional requirements', 'User stories: role, feature, benefit', 'Requirements must be testable and traceable'] }
            ]
          }
        ]
      },
      {
        id: 'cse360-ch2', number: 2, title: 'Testing and Quality Assurance', duration: '2hr',
        topics: [
          {
            id: 'cse360-ch2-t1', number: '2.1', title: 'Testing Strategies',
            lessons: [
              { id: 'cse360-l3', title: 'Unit, Integration, and System Testing', duration: '16 min', type: 'lesson',
                content: 'Testing verifies that software behaves as expected. Unit tests check individual functions or methods in isolation. Integration tests verify that components work together. System tests validate the entire application end-to-end.\n\nBlack-box testing designs test cases from requirements without knowing the code. White-box testing uses knowledge of the code structure to achieve coverage goals: statement coverage, branch coverage, and path coverage.\n\nTest-driven development (TDD) writes tests before code: Red (write a failing test), Green (write minimal code to pass), Refactor (improve the code). This ensures comprehensive test coverage and drives clean design.\n\nContinuous integration (CI) automatically builds and tests code on every commit, catching issues early.',
                keyPoints: ['Unit → Integration → System testing pyramid', 'Black-box vs white-box testing', 'TDD: Red → Green → Refactor'] }
            ]
          }
        ]
      }
    ]
  },

  // ==================== ELECTRICAL ENGINEERING ====================
  {
    id: 'eee-203',
    title: 'Signals and Systems',
    code: 'EEE 203',
    subject: 'eee',
    description: 'Continuous and discrete signals, convolution, Fourier and Laplace transforms',
    chapters: [
      {
        id: 'eee203-ch1', number: 1, title: 'Continuous-Time Signals', duration: '3hr',
        topics: [
          {
            id: 'eee203-ch1-t1', number: '1.1', title: 'Signal Classification',
            lessons: [
              { id: 'eee203-l1', title: 'Energy and Power Signals', duration: '14 min', type: 'lesson',
                content: 'Signals are functions that carry information. A continuous-time signal x(t) is defined for all real t, while a discrete-time signal x[n] is defined only at integer values of n.\n\nAn energy signal has finite total energy: E = ∫|x(t)|² dt < ∞. A power signal has finite average power: P = lim(T→∞) (1/2T)∫|x(t)|² dt. Most practical signals are one or the other, but not both.\n\nOther classifications include: periodic vs aperiodic (does the signal repeat?), even vs odd (symmetry about t=0), causal vs non-causal (is x(t)=0 for t<0?), and deterministic vs random.',
                keyPoints: ['Energy signal: finite total energy', 'Power signal: finite average power', 'Periodic signals repeat: x(t) = x(t+T)'] },
              { id: 'eee203-l2', title: 'Convolution and LTI Systems', duration: '18 min', type: 'lesson',
                content: 'A linear time-invariant (LTI) system is completely characterized by its impulse response h(t). The output for any input x(t) is given by convolution: y(t) = x(t) * h(t) = ∫ x(τ)h(t−τ) dτ.\n\nTo compute convolution graphically: flip h(τ), shift it by t, multiply with x(τ), and integrate. The result gives y(t) for each value of t.\n\nKey properties: convolution is commutative (x*h = h*x), associative ((x*h₁)*h₂ = x*(h₁*h₂)), and distributive over addition. Cascaded LTI systems can be combined by convolving their impulse responses.',
                keyPoints: ['y(t) = x(t) * h(t) = ∫ x(τ)h(t−τ) dτ', 'Flip, shift, multiply, integrate', 'Cascade: convolve impulse responses'] }
            ]
          }
        ]
      },
      {
        id: 'eee203-ch2', number: 2, title: 'Frequency Domain Analysis', duration: '3hr',
        topics: [
          {
            id: 'eee203-ch2-t1', number: '2.1', title: 'Fourier Transform',
            lessons: [
              { id: 'eee203-l3', title: 'Fourier Transform Properties', duration: '16 min', type: 'lesson',
                content: 'The Fourier transform decomposes a signal into its frequency components: X(ω) = ∫ x(t)e^{-jωt} dt. The inverse transform reconstructs the signal: x(t) = (1/2π)∫ X(ω)e^{jωt} dω.\n\nImportant properties: linearity (af₁+bf₂ ↔ aF₁+bF₂), time shift (x(t−t₀) ↔ e^{-jωt₀}X(ω)), frequency shift (e^{jω₀t}x(t) ↔ X(ω−ω₀)), and convolution in time becomes multiplication in frequency.\n\nThe convolution property is perhaps most powerful: convolution is computationally expensive in the time domain but trivial in the frequency domain. This is the basis of fast filtering algorithms used in audio processing, communications, and image processing.',
                keyPoints: ['X(ω) = ∫ x(t)e^{-jωt} dt', 'Convolution in time = multiplication in frequency', 'Time shift ↔ phase shift'] }
            ]
          }
        ]
      }
    ]
  },

  // ==================== MECHANICAL ENGINEERING ====================
  {
    id: 'mae-242',
    title: 'Dynamics',
    code: 'MAE 242',
    subject: 'mae',
    description: 'Kinematics and kinetics of particles and rigid bodies',
    chapters: [
      {
        id: 'mae242-ch1', number: 1, title: 'Particle Kinematics', duration: '3hr',
        topics: [
          {
            id: 'mae242-ch1-t1', number: '1.1', title: 'Rectilinear and Curvilinear Motion',
            lessons: [
              { id: 'mae242-l1', title: 'Position, Velocity, and Acceleration', duration: '15 min', type: 'lesson',
                content: 'Dynamics studies bodies in motion. For a particle moving along a straight line, position s(t), velocity v = ds/dt, and acceleration a = dv/dt = d²s/dt² are related by differentiation and integration.\n\nFor constant acceleration: v = v₀ + at, s = s₀ + v₀t + ½at², and v² = v₀² + 2a(s − s₀). These are the kinematic equations you likely saw in physics, but in dynamics we apply them to more complex engineering scenarios.\n\nFor curvilinear motion, we decompose into components. In Cartesian: r = xi + yj + zk. In normal-tangential (n-t): aₜ = dv/dt (tangential) and aₙ = v²/ρ (normal, toward center of curvature). In polar (r-θ): aᵣ = r̈ − rθ̇² and aθ = rθ̈ + 2ṙθ̇.',
                keyPoints: ['v = ds/dt, a = dv/dt', 'Constant accel: v² = v₀² + 2a(s−s₀)', 'Normal acceleration aₙ = v²/ρ'] },
              { id: 'mae242-l2', title: 'Relative Motion and Dependent Motion', duration: '14 min', type: 'lesson',
                content: 'Relative motion analysis relates the motion of two particles: v_B = v_A + v_{B/A}. The velocity of B as seen from A is found by vector subtraction. This is essential for analyzing mechanisms, gears, and vehicles.\n\nDependent motion occurs when particles are connected by inextensible cords or linkages. The key constraint is that the total length of cord is constant. By differentiating this constraint, we relate the velocities and accelerations of connected bodies.\n\nFor a simple pulley: if one end moves down by Δs, the other moves up by Δs. For compound pulleys, the ratio depends on the number of cord segments supporting the load.',
                keyPoints: ['v_B = v_A + v_{B/A}', 'Cord constraint: total length = constant', 'Differentiate constraints for velocity relations'] }
            ]
          }
        ]
      },
      {
        id: 'mae242-ch2', number: 2, title: 'Kinetics of Particles', duration: '3hr',
        topics: [
          {
            id: 'mae242-ch2-t1', number: '2.1', title: 'Newton\'s Laws and Energy Methods',
            lessons: [
              { id: 'mae242-l3', title: 'Force, Mass, and Acceleration', duration: '16 min', type: 'lesson',
                content: 'Newton\'s second law ΣF = ma is the foundation of kinetics. For a particle, draw a free body diagram (FBD) showing all external forces, then set up equations of motion along each coordinate direction.\n\nIn Cartesian: ΣFₓ = maₓ, ΣFᵧ = maᵧ. In n-t coordinates: ΣFₜ = maₜ, ΣFₙ = maₙ = mv²/ρ. In polar: ΣFᵣ = m(r̈ − rθ̇²), ΣFθ = m(rθ̈ + 2ṙθ̇).\n\nChoosing the right coordinate system simplifies the problem dramatically. Use Cartesian for straight-line and projectile motion, n-t for circular and curved paths, and polar for orbital mechanics and rotating systems.',
                keyPoints: ['ΣF = ma in each coordinate direction', 'Choose coordinates to match the motion path', 'FBD is always the first step'] },
              { id: 'mae242-l4', title: 'Work-Energy and Impulse-Momentum', duration: '15 min', type: 'lesson',
                content: 'The work-energy theorem provides an alternative to Newton\'s law when forces and displacements are known: T₁ + ΣU₁₋₂ = T₂, where T = ½mv² is kinetic energy and U is work done by forces.\n\nConservative forces (gravity, springs) have associated potential energy V. For these: T₁ + V₁ = T₂ + V₂ (conservation of energy). Gravity: V = mgh. Springs: V = ½ks².\n\nThe impulse-momentum theorem relates force over time to change in momentum: ∫F dt = mΔv. For collisions, conservation of momentum (Σmv₁ = Σmv₂) is essential. Elastic collisions also conserve kinetic energy; inelastic collisions do not.',
                keyPoints: ['T₁ + ΣU = T₂ (work-energy)', 'Conservation: T₁ + V₁ = T₂ + V₂', 'Impulse = change in momentum'] }
            ]
          }
        ]
      }
    ]
  },

  // ==================== CIVIL ENGINEERING ====================
  {
    id: 'cee-210',
    title: 'Engineering Mechanics: Statics',
    code: 'CEE 210',
    subject: 'cee',
    description: 'Equilibrium of rigid bodies, trusses, frames, and distributed forces',
    chapters: [
      {
        id: 'cee210-ch1', number: 1, title: 'Force Systems and Equilibrium', duration: '3hr',
        topics: [
          {
            id: 'cee210-ch1-t1', number: '1.1', title: 'Forces and Moments',
            lessons: [
              { id: 'cee210-l1', title: 'Resultant of Force Systems', duration: '14 min', type: 'lesson',
                content: 'Statics deals with bodies in equilibrium — zero net force and zero net moment. Forces are vectors with magnitude, direction, and point of application. The resultant of several forces is their vector sum.\n\nFor concurrent forces (all meeting at a point), resolve each into components: Rₓ = ΣFₓ, Rᵧ = ΣFᵧ. The magnitude is R = √(Rₓ² + Rᵧ²) and direction θ = arctan(Rᵧ/Rₓ).\n\nFor non-concurrent forces, moments matter. The moment of a force about a point is M = r × F (cross product). In 2D: M = Fd, where d is the perpendicular distance from the point to the line of action. Moments cause rotation and must be balanced for equilibrium.',
                keyPoints: ['Resultant: R = ΣF (vector sum)', 'Moment: M = r × F', 'Equilibrium: ΣF = 0 and ΣM = 0'] },
              { id: 'cee210-l2', title: 'Free Body Diagrams and Equilibrium', duration: '16 min', type: 'lesson',
                content: 'The free body diagram (FBD) is the most important tool in statics. To draw one: isolate the body, replace all supports with their reaction forces, show all applied loads, and include dimensions.\n\nSupport reactions depend on the type: a pin provides two force components (Aₓ, Aᵧ), a roller provides one normal force, and a fixed support provides two force components plus a moment.\n\nFor a 2D rigid body, there are three equilibrium equations: ΣFₓ = 0, ΣFᵧ = 0, ΣM_A = 0. These give at most three unknowns. If there are more unknowns, the structure is statically indeterminate and requires additional equations (deformation compatibility).',
                keyPoints: ['FBD: isolate body, show all forces and moments', 'Pin: 2 reactions, Roller: 1, Fixed: 3', 'Three equilibrium equations in 2D'] }
            ]
          }
        ]
      },
      {
        id: 'cee210-ch2', number: 2, title: 'Structures', duration: '3hr',
        topics: [
          {
            id: 'cee210-ch2-t1', number: '2.1', title: 'Trusses',
            lessons: [
              { id: 'cee210-l3', title: 'Method of Joints and Sections', duration: '18 min', type: 'lesson',
                content: 'A truss is a structure made of straight members connected at joints (pins). All loads are applied at joints, and members carry only axial forces (tension or compression).\n\nMethod of Joints: isolate each joint as a free body. Since each joint is in equilibrium, ΣFₓ = 0 and ΣFᵧ = 0 give two equations per joint. Start at a joint with at most two unknowns.\n\nMethod of Sections: cut through the truss to isolate a section, then apply three equilibrium equations (ΣFₓ, ΣFᵧ, ΣM) to find forces in the cut members directly. This is faster when you need only specific member forces.\n\nZero-force members carry no load under the current loading. They can be identified by inspection: at an unloaded joint with only two non-collinear members, both are zero-force members.',
                keyPoints: ['Method of Joints: 2 equations per joint', 'Method of Sections: cut and use 3 equilibrium equations', 'Zero-force members: no load, identified by inspection'] }
            ]
          }
        ]
      }
    ]
  },

  // ==================== BIOLOGY ====================
  {
    id: 'bio-182',
    title: 'General Biology II',
    code: 'BIO 182',
    subject: 'biology',
    description: 'Evolution, ecology, plant and animal diversity, and physiology',
    chapters: [
      {
        id: 'bio182-ch1', number: 1, title: 'Evolution and Natural Selection', duration: '3hr',
        topics: [
          {
            id: 'bio182-ch1-t1', number: '1.1', title: 'Mechanisms of Evolution',
            lessons: [
              { id: 'bio182-l1', title: 'Darwin\'s Theory and Evidence for Evolution', duration: '15 min', type: 'lesson',
                content: 'Evolution is the change in allele frequencies in a population over time. Darwin\'s theory of natural selection has four key observations: variation exists in populations, some variation is heritable, more offspring are produced than can survive, and individuals with favorable traits have higher fitness.\n\nEvidence for evolution comes from multiple sources: the fossil record shows transitional forms, comparative anatomy reveals homologous structures (same origin, different function) vs analogous structures (different origin, same function), molecular biology shows DNA sequence similarities, and biogeography explains species distribution patterns.\n\nThe Hardy-Weinberg principle provides a null model: in a large, random-mating population with no selection, mutation, or migration, allele frequencies remain constant. Deviations indicate evolution is occurring.',
                keyPoints: ['Natural selection requires variation, heritability, differential survival', 'Homologous vs analogous structures', 'Hardy-Weinberg: p² + 2pq + q² = 1'] },
              { id: 'bio182-l2', title: 'Speciation and Macroevolution', duration: '14 min', type: 'lesson',
                content: 'Speciation is the formation of new species. Allopatric speciation occurs when populations are geographically separated (a river, mountain range). Over time, genetic divergence leads to reproductive isolation.\n\nSympatric speciation occurs without geographic separation, often through polyploidy (chromosome doubling) in plants or ecological specialization in animals. Parapatric speciation occurs in adjacent populations with limited gene flow.\n\nReproductive isolation can be prezygotic (different habitats, mating times, or behaviors prevent mating) or postzygotic (hybrids are inviable or infertile, like mules). The biological species concept defines species as groups that can interbreed and produce fertile offspring.',
                keyPoints: ['Allopatric: geographic separation', 'Sympatric: no geographic barrier (often polyploidy)', 'Prezygotic vs postzygotic isolation'] }
            ]
          }
        ]
      },
      {
        id: 'bio182-ch2', number: 2, title: 'Ecology', duration: '2hr',
        topics: [
          {
            id: 'bio182-ch2-t1', number: '2.1', title: 'Population and Community Ecology',
            lessons: [
              { id: 'bio182-l3', title: 'Population Growth Models', duration: '14 min', type: 'lesson',
                content: 'Population ecology studies how populations change in size over time. Exponential growth occurs when resources are unlimited: dN/dt = rN, giving N(t) = N₀e^{rt}. This produces a J-shaped curve.\n\nLogistic growth incorporates a carrying capacity K: dN/dt = rN(1 − N/K). As N approaches K, growth slows, producing an S-shaped (sigmoid) curve. Real populations often fluctuate around K.\n\nLife history strategies fall on a continuum: r-selected species (many small offspring, little parental care, rapid maturity — bacteria, insects) vs K-selected species (few large offspring, extensive parental care, slow maturity — elephants, humans).',
                keyPoints: ['Exponential: dN/dt = rN (J-curve)', 'Logistic: dN/dt = rN(1−N/K) (S-curve)', 'r-selected vs K-selected strategies'] }
            ]
          }
        ]
      }
    ]
  },

  // ==================== INDUSTRIAL ENGINEERING ====================
  {
    id: 'iee-475',
    title: 'Simulation Modeling',
    code: 'IEE 475',
    subject: 'iee',
    description: 'Discrete-event simulation for system analysis and optimization',
    chapters: [
      {
        id: 'iee475-ch1', number: 1, title: 'Simulation Fundamentals', duration: '3hr',
        topics: [
          {
            id: 'iee475-ch1-t1', number: '1.1', title: 'Discrete-Event Simulation',
            lessons: [
              { id: 'iee475-l1', title: 'Introduction to DES', duration: '15 min', type: 'lesson',
                content: 'Discrete-event simulation (DES) models a system as a sequence of events occurring at discrete time points. Between events, the system state does not change. This is ideal for queuing systems, manufacturing lines, supply chains, and service operations.\n\nKey components: entities (customers, parts), resources (servers, machines), queues (waiting lines), and events (arrivals, departures). The simulation clock advances from event to event, skipping idle periods.\n\nRandom inputs (inter-arrival times, service times) are modeled by probability distributions fitted to real data. Common distributions include exponential (memoryless arrivals), normal, triangular, and empirical distributions.\n\nOutput analysis requires multiple replications to estimate confidence intervals for performance metrics like average wait time, utilization, and throughput.',
                keyPoints: ['DES: events at discrete time points, state constant between events', 'Entities, resources, queues, events', 'Multiple replications for statistical validity'] },
              { id: 'iee475-l2', title: 'Random Number Generation and Input Modeling', duration: '14 min', type: 'lesson',
                content: 'Simulation requires random variates from specified distributions. Pseudo-random number generators (PRNGs) produce deterministic sequences that appear random. The linear congruential generator (LCG) is the classic: Xₙ₊₁ = (aXₙ + c) mod m.\n\nThe inverse transform method converts uniform(0,1) random numbers to any desired distribution: if U ~ Uniform(0,1), then X = F⁻¹(U) has CDF F. For example, exponential variates: X = −(1/λ)ln(1−U).\n\nInput modeling involves collecting real data, fitting candidate distributions (exponential, normal, Weibull), and testing goodness-of-fit using chi-square or Kolmogorov-Smirnov tests. Good input models are critical — garbage in, garbage out.',
                keyPoints: ['LCG: Xₙ₊₁ = (aXₙ + c) mod m', 'Inverse transform: X = F⁻¹(U)', 'Fit distributions to real data, test goodness-of-fit'] }
            ]
          }
        ]
      }
    ]
  }
];
