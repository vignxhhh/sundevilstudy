import { Course } from '@/types/course';

export const stemExpansionCourses: Course[] = [
  // ==================== MAT 343 - Applied Linear Algebra ====================
  {
    id: 'mat343',
    title: 'Applied Linear Algebra',
    code: 'MAT 343',
    subject: 'math',
    description: 'Matrix algebra, vector spaces, linear transformations, eigenvalues and eigenvectors, orthogonality, and applications to engineering systems',
    chapters: [
      {
        id: 'mat343-ch1',
        number: 1,
        title: 'Systems of Linear Equations and Matrices',
        duration: '3hr',
        topics: [
          {
            id: 'mat343-ch1-t1',
            number: '1.1',
            title: 'Systems of Linear Equations',
            lessons: [
              {
                id: 'mat343-ch1-t1-l1',
                title: 'Introduction to Linear Systems',
                duration: '15 min',
                type: 'lesson',
                content: "Linear algebra is the mathematics of linear systems, and it is arguably the most directly applicable branch of mathematics in all of engineering. Every time you solve a circuit, model a structure, train a machine learning model, or render 3D graphics, you are using linear algebra.\n\nA system of linear equations is a collection of equations where each equation is linear — meaning variables appear only to the first power, with no products of variables. For example, 2x + 3y = 7 and x - y = 1 form a system of two equations in two unknowns.\n\nGeometrically, each linear equation in two variables represents a line in the plane. The solution to the system is where these lines intersect. For three variables, each equation represents a plane in 3D space, and the solution is where the planes intersect.\n\nThree outcomes are possible: exactly one solution (lines cross at a point), no solution (lines are parallel), or infinitely many solutions (lines coincide). Understanding which case applies — and finding the solution when it exists — is the central problem of linear algebra.\n\nWe represent systems compactly using matrices. The coefficient matrix holds the coefficients, and the augmented matrix appends the constants. This matrix representation lets us apply systematic algorithms rather than ad hoc elimination.",
                keyPoints: [
                  'Linear systems have variables only to the first power with no products',
                  'Three possible outcomes: unique solution, no solution, infinitely many solutions',
                  'Matrix representation enables systematic solution algorithms',
                  'Linear algebra underpins circuits, structures, ML, graphics, and more'
                ],
                tips: ['Always write the augmented matrix [A|b] to keep track of both coefficients and constants during row reduction.'],
                flashcards: [
                  { id: 'mat343-f1', front: 'What are the three possible outcomes for a system of linear equations?', back: 'Exactly one solution (consistent, independent), no solution (inconsistent), or infinitely many solutions (consistent, dependent).' },
                  { id: 'mat343-f2', front: 'What does the augmented matrix [A|b] represent?', back: 'The coefficient matrix A combined with the constant vector b, written as a single matrix for row reduction.' }
                ]
              },
              {
                id: 'mat343-ch1-t1-l2',
                title: 'Gaussian Elimination and Row Echelon Form',
                duration: '18 min',
                type: 'lesson',
                content: "Gaussian elimination is the workhorse algorithm of linear algebra. It systematically transforms any augmented matrix into row echelon form using three elementary row operations: swapping two rows, multiplying a row by a nonzero scalar, and adding a multiple of one row to another.\n\nRow echelon form has three properties: all zero rows are at the bottom, the leading entry (pivot) of each nonzero row is to the right of the pivot in the row above, and all entries below each pivot are zero.\n\nReduced row echelon form (RREF) goes further: each pivot equals 1, and all entries above each pivot are also zero. RREF is unique for any given matrix, making it the canonical form for reading off solutions.\n\nThe algorithm proceeds column by column from left to right. For each column, find a nonzero entry (the pivot), swap it to the correct row if needed, then use row operations to eliminate all entries below it. For RREF, also eliminate entries above.\n\nOnce in RREF, reading the solution is straightforward. Variables corresponding to pivot columns are basic variables with determined values. Variables corresponding to non-pivot columns are free variables that can take any value, parameterizing infinitely many solutions.\n\nThe computational cost of Gaussian elimination is O(n³) for an n×n matrix, making it practical for systems with thousands of variables — a daily occurrence in engineering simulation.",
                keyPoints: [
                  'Three elementary row operations: swap, scale, add multiple',
                  'Row echelon form: zeros below pivots, pivots staircase right',
                  'RREF: pivots are 1, zeros above and below — unique for each matrix',
                  'Pivot columns → basic variables; non-pivot columns → free variables',
                  'Complexity is O(n³) — practical for large engineering systems'
                ],
                tips: ['When doing Gaussian elimination by hand, choose pivots that minimize fractions. Swap rows strategically to work with integers as long as possible.'],
                flashcards: [
                  { id: 'mat343-f3', front: 'What are the three elementary row operations?', back: '1) Swap two rows. 2) Multiply a row by a nonzero scalar. 3) Add a scalar multiple of one row to another.' },
                  { id: 'mat343-f4', front: 'What distinguishes RREF from REF?', back: 'In RREF, every pivot is 1 and all entries above AND below each pivot are 0. In REF, only entries below pivots must be 0.' }
                ]
              }
            ]
          },
          {
            id: 'mat343-ch1-t2',
            number: '1.2',
            title: 'Matrix Operations',
            lessons: [
              {
                id: 'mat343-ch1-t2-l1',
                title: 'Matrix Arithmetic and Properties',
                duration: '16 min',
                type: 'lesson',
                content: "Matrices aren't just bookkeeping devices — they are mathematical objects with their own rich algebra. Understanding matrix operations is essential because they model linear transformations, which are everywhere in engineering.\n\nMatrix addition is element-wise and requires matrices of the same dimensions. Scalar multiplication scales every entry. Both are straightforward.\n\nMatrix multiplication is the critical operation. To multiply A (m×n) by B (n×p), the number of columns in A must equal the number of rows in B. The result is m×p. Entry (i,j) of the product AB is the dot product of row i of A with column j of B.\n\nCritical warning: matrix multiplication is NOT commutative. AB ≠ BA in general. This catches many students off guard. However, multiplication IS associative: (AB)C = A(BC), and it distributes over addition: A(B+C) = AB + AC.\n\nThe identity matrix I has 1s on the diagonal and 0s elsewhere. AI = IA = A for any compatible matrix A. The zero matrix has all entries 0 and acts like the number 0.\n\nThe transpose of A, written A^T, flips rows and columns. Key property: (AB)^T = B^T A^T — note the reversal of order! This reversal pattern appears repeatedly in linear algebra.",
                keyPoints: [
                  'Matrix multiplication: row-by-column dot products, requires compatible dimensions',
                  'AB ≠ BA in general — multiplication is NOT commutative',
                  'Identity matrix I: AI = IA = A',
                  'Transpose reverses order: (AB)^T = B^T A^T',
                  'Multiplication is associative and distributive over addition'
                ],
                flashcards: [
                  { id: 'mat343-f5', front: 'Can you multiply a 3×4 matrix by a 4×2 matrix? What size is the result?', back: 'Yes. Inner dimensions match (4=4). Result is 3×2.' },
                  { id: 'mat343-f6', front: 'What is (AB)^T?', back: 'B^T A^T — the transpose of a product reverses the order.' }
                ]
              },
              {
                id: 'mat343-ch1-t2-l2',
                title: 'Matrix Inverses and Determinants',
                duration: '20 min',
                type: 'lesson',
                content: "The inverse of a square matrix A, denoted A⁻¹, satisfies AA⁻¹ = A⁻¹A = I. Not every matrix has an inverse — those that do are called invertible or nonsingular.\n\nFor a 2×2 matrix [[a,b],[c,d]], the inverse is (1/det) × [[d,-b],[-c,a]], where det = ad - bc. This only works when the determinant is nonzero.\n\nFor larger matrices, we find the inverse by augmenting [A|I] and row-reducing to [I|A⁻¹]. If the left side cannot be reduced to I, the matrix is singular (not invertible).\n\nThe determinant is a scalar that encodes key information about a matrix. For 2×2: det = ad - bc. For 3×3, use cofactor expansion along any row or column. Key properties: det(AB) = det(A)det(B), det(A^T) = det(A), and det(A⁻¹) = 1/det(A).\n\nA matrix is invertible if and only if its determinant is nonzero. Geometrically, the determinant measures how the linear transformation scales area (2D) or volume (3D). A zero determinant means the transformation collapses space into a lower dimension.\n\nWhy do engineers care? Solving Ax = b when A is invertible gives x = A⁻¹b. In circuit analysis, structural analysis, and control systems, this is how we find currents, displacements, and state variables.",
                keyPoints: [
                  'A⁻¹ exists iff det(A) ≠ 0 (nonsingular/invertible)',
                  '2×2 inverse: (1/det) × [[d,-b],[-c,a]]',
                  'General inverse: row-reduce [A|I] to get [I|A⁻¹]',
                  'det(AB) = det(A)det(B), det(A^T) = det(A)',
                  'Determinant measures volume scaling; zero means dimensional collapse'
                ],
                flashcards: [
                  { id: 'mat343-f7', front: 'When is a square matrix invertible?', back: 'When its determinant is nonzero (equivalently: when it has full rank, when its columns are linearly independent, when Ax=0 has only the trivial solution).' },
                  { id: 'mat343-f8', front: 'What does det(A) = 0 mean geometrically?', back: 'The linear transformation collapses space into a lower dimension (e.g., 3D space squished to a plane or line).' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat343-ch2',
        number: 2,
        title: 'Vector Spaces and Linear Transformations',
        duration: '4hr',
        topics: [
          {
            id: 'mat343-ch2-t1',
            number: '2.1',
            title: 'Vector Spaces and Subspaces',
            lessons: [
              {
                id: 'mat343-ch2-t1-l1',
                title: 'Abstract Vector Spaces',
                duration: '18 min',
                type: 'lesson',
                content: "You already know vectors as arrows in 2D or 3D space. But the concept of a vector space is far more general and powerful. A vector space is any set V with two operations — addition and scalar multiplication — satisfying ten axioms (closure, associativity, commutativity, identity, inverses for addition; closure, associativity, distributivity, identity for scalar multiplication).\n\nWhy abstract? Because polynomials, matrices, functions, and signals all form vector spaces! The polynomial p(x) = 3x² + 2x - 1 can be treated as a vector. The set of all continuous functions on [0,1] is a vector space. This abstraction lets us apply the same powerful tools (basis, dimension, linear independence) to wildly different mathematical objects.\n\nA subspace is a subset of a vector space that is itself a vector space under the same operations. To verify a subset W is a subspace, check three things: (1) the zero vector is in W, (2) W is closed under addition, and (3) W is closed under scalar multiplication.\n\nFour fundamental subspaces of a matrix A are critical: the column space (range of A), the null space (solutions to Ax=0), the row space, and the left null space. These four subspaces completely characterize what a matrix does as a linear transformation.",
                keyPoints: [
                  'A vector space is any set with addition and scalar multiplication satisfying ten axioms',
                  'Polynomials, matrices, functions, and signals are all vector spaces',
                  'Subspace test: contains zero vector, closed under addition and scalar multiplication',
                  'Four fundamental subspaces: column space, null space, row space, left null space'
                ],
                flashcards: [
                  { id: 'mat343-f9', front: 'What are the three conditions to verify a subspace?', back: '1) Contains the zero vector. 2) Closed under addition (u+v in W). 3) Closed under scalar multiplication (cv in W).' },
                  { id: 'mat343-f10', front: 'Name the four fundamental subspaces of a matrix A.', back: 'Column space C(A), null space N(A), row space C(A^T), and left null space N(A^T).' }
                ]
              }
            ]
          },
          {
            id: 'mat343-ch2-t2',
            number: '2.2',
            title: 'Basis, Dimension, and Rank',
            lessons: [
              {
                id: 'mat343-ch2-t2-l1',
                title: 'Linear Independence, Basis, and Dimension',
                duration: '16 min',
                type: 'lesson',
                content: "A set of vectors is linearly independent if no vector can be written as a linear combination of the others. Equivalently, the only solution to c₁v₁ + c₂v₂ + ... + cₙvₙ = 0 is c₁ = c₂ = ... = cₙ = 0.\n\nA basis for a vector space V is a set of vectors that is both linearly independent AND spans V (every vector in V can be written as a linear combination of basis vectors). The dimension of V is the number of vectors in any basis — this number is always the same regardless of which basis you choose.\n\nFor R^n, the standard basis consists of the unit vectors e₁, e₂, ..., eₙ. But there are infinitely many other bases! Any n linearly independent vectors in R^n form a basis.\n\nThe rank of a matrix is the dimension of its column space (equivalently, the number of pivots in its RREF). The Rank-Nullity Theorem states: rank(A) + nullity(A) = n, where n is the number of columns. This beautiful result says that the dimensions of the column space and null space always add up to the total number of variables.\n\nIn engineering, rank tells you how many independent equations you have. If rank < number of unknowns, you have free variables and infinitely many solutions (or the system is underdetermined).",
                keyPoints: [
                  'Linear independence: only trivial solution to c₁v₁ + ... + cₙvₙ = 0',
                  'Basis: linearly independent set that spans the space',
                  'Dimension = number of basis vectors (unique for each space)',
                  'Rank-Nullity Theorem: rank(A) + nullity(A) = number of columns',
                  'Rank = number of pivots = dimension of column space'
                ],
                flashcards: [
                  { id: 'mat343-f11', front: 'State the Rank-Nullity Theorem.', back: 'For an m×n matrix A: rank(A) + nullity(A) = n, where rank is the dimension of the column space and nullity is the dimension of the null space.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat343-ch3',
        number: 3,
        title: 'Eigenvalues and Eigenvectors',
        duration: '3hr',
        topics: [
          {
            id: 'mat343-ch3-t1',
            number: '3.1',
            title: 'Eigenvalue Problems',
            lessons: [
              {
                id: 'mat343-ch3-t1-l1',
                title: 'Eigenvalues and Eigenvectors',
                duration: '20 min',
                type: 'lesson',
                content: "Eigenvalues and eigenvectors are among the most important concepts in all of applied mathematics. An eigenvector of a square matrix A is a nonzero vector v such that Av = λv — meaning A simply scales v by the factor λ (the eigenvalue). The transformation doesn't change the direction, only the magnitude.\n\nTo find eigenvalues, solve the characteristic equation det(A - λI) = 0. This is a polynomial in λ whose degree equals the matrix size. For a 2×2 matrix, it's a quadratic; for 3×3, a cubic; and so on.\n\nOnce you have an eigenvalue λ, find its eigenvectors by solving (A - λI)v = 0. The solution space is the eigenspace for that eigenvalue.\n\nWhy do engineers obsess over eigenvalues? Because they reveal the intrinsic behavior of systems. In structural engineering, eigenvalues give natural frequencies of vibration. In control theory, they determine system stability (negative eigenvalues = stable). In quantum mechanics, they give energy levels. In Google's PageRank, the dominant eigenvector ranks all web pages.\n\nDiagonalization is the crown jewel: if A has n linearly independent eigenvectors, then A = PDP⁻¹, where D is diagonal with eigenvalues and P has eigenvectors as columns. This makes computing A^k trivial: A^k = PD^kP⁻¹, because raising a diagonal matrix to a power just raises each diagonal entry to that power.",
                keyPoints: [
                  'Eigenvector: Av = λv — A only scales v, no direction change',
                  'Find eigenvalues: solve det(A - λI) = 0 (characteristic equation)',
                  'Find eigenvectors: solve (A - λI)v = 0',
                  'Eigenvalues reveal natural frequencies, stability, energy levels',
                  'Diagonalization: A = PDP⁻¹ makes A^k = PD^kP⁻¹'
                ],
                tips: ['When computing det(A - λI), expand along a row or column with the most zeros to save time.'],
                flashcards: [
                  { id: 'mat343-f12', front: 'What is the characteristic equation of matrix A?', back: 'det(A - λI) = 0. Its roots are the eigenvalues of A.' },
                  { id: 'mat343-f13', front: 'What does diagonalization A = PDP⁻¹ give us?', back: 'Easy computation of powers: A^k = PD^kP⁻¹. Also reveals the fundamental modes/behaviors of the system.' }
                ]
              }
            ]
          },
          {
            id: 'mat343-ch3-t2',
            number: '3.2',
            title: 'Orthogonality and Least Squares',
            lessons: [
              {
                id: 'mat343-ch3-t2-l1',
                title: 'Orthogonal Projections and Gram-Schmidt',
                duration: '18 min',
                type: 'lesson',
                content: "Orthogonality — the generalization of perpendicularity — is a powerful concept that connects geometry with algebra. Two vectors u and v are orthogonal if their dot product u·v = 0.\n\nThe orthogonal projection of a vector b onto a subspace W gives the closest vector in W to b. The formula for projecting b onto a single vector a is proj_a(b) = (a·b / a·a) × a. This minimizes the distance ||b - proj||.\n\nThe Gram-Schmidt process transforms any basis into an orthogonal (or orthonormal) basis. Starting with vectors v₁, v₂, ..., vₙ: keep u₁ = v₁, then u₂ = v₂ - proj_{u₁}(v₂), then u₃ = v₃ - proj_{u₁}(v₃) - proj_{u₂}(v₃), and so on. Normalize each to get an orthonormal basis.\n\nWhy does this matter? The Least Squares method uses orthogonal projection to find the best approximate solution to an overdetermined system Ax = b (more equations than unknowns). The solution minimizes ||Ax - b||² and satisfies the normal equations A^TAx = A^Tb.\n\nLeast squares is the foundation of linear regression, signal processing, GPS positioning, and countless engineering applications. Every time you fit a line or curve to data, you're using least squares.",
                keyPoints: [
                  'Orthogonal vectors: u·v = 0',
                  'Projection formula: proj_a(b) = (a·b / a·a) × a',
                  'Gram-Schmidt: systematically creates orthonormal basis',
                  'Least squares: solve A^TAx = A^Tb for best approximate solution',
                  'Applications: regression, signal processing, GPS, curve fitting'
                ],
                flashcards: [
                  { id: 'mat343-f14', front: 'What is the normal equation for least squares?', back: 'A^TAx = A^Tb. The solution x minimizes ||Ax - b||².' },
                  { id: 'mat343-f15', front: 'What does the Gram-Schmidt process do?', back: 'Converts any basis into an orthogonal (or orthonormal) basis by iteratively subtracting projections onto previously computed basis vectors.' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== CSE 230 - Computer Organization ====================
  {
    id: 'cse230',
    title: 'Computer Organization and Assembly Language',
    code: 'CSE 230',
    subject: 'cse',
    description: 'Number systems, logic gates, assembly language programming, memory hierarchy, instruction set architecture, and computer organization',
    chapters: [
      {
        id: 'cse230-ch1',
        number: 1,
        title: 'Number Systems and Data Representation',
        duration: '2.5hr',
        topics: [
          {
            id: 'cse230-ch1-t1',
            number: '1.1',
            title: 'Binary, Octal, and Hexadecimal',
            lessons: [
              {
                id: 'cse230-ch1-t1-l1',
                title: 'Number Systems and Conversions',
                duration: '18 min',
                type: 'lesson',
                content: "Computers operate in binary — base 2 — because transistors have two stable states: on (1) and off (0). Understanding number systems is the foundation of computer organization.\n\nDecimal (base 10) uses digits 0-9. Binary (base 2) uses 0-1. Octal (base 8) uses 0-7. Hexadecimal (base 16) uses 0-9 and A-F. Each system uses positional notation where the value of a digit depends on its position.\n\nTo convert binary to decimal, multiply each bit by its positional power of 2 and sum: 1011₂ = 1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 8+0+2+1 = 11.\n\nTo convert decimal to binary, repeatedly divide by 2 and collect remainders (read bottom to top): 13 ÷ 2 = 6 R1, 6 ÷ 2 = 3 R0, 3 ÷ 2 = 1 R1, 1 ÷ 2 = 0 R1 → 1101₂.\n\nHexadecimal is especially important because each hex digit maps exactly to 4 binary bits, making it a compact notation for binary data. 0xA3 = 1010 0011₂. Engineers use hex constantly for memory addresses, color codes, and debugging.\n\nSigned integers use two's complement representation. To negate a number: flip all bits and add 1. The leftmost bit is the sign bit (0=positive, 1=negative). An n-bit two's complement number ranges from -2^(n-1) to 2^(n-1)-1.",
                keyPoints: [
                  'Computers use binary because transistors have two states',
                  'Positional notation: digit value depends on position',
                  'Each hex digit = exactly 4 binary bits',
                  'Two\'s complement: flip bits and add 1 to negate',
                  'n-bit signed range: -2^(n-1) to 2^(n-1)-1'
                ],
                flashcards: [
                  { id: 'cse230-f1', front: 'Convert 0xFF to decimal.', back: '255. F=15, so 15×16 + 15×1 = 240+15 = 255.' },
                  { id: 'cse230-f2', front: 'What is the range of an 8-bit two\'s complement integer?', back: '-128 to +127 (-2⁷ to 2⁷-1).' }
                ]
              }
            ]
          },
          {
            id: 'cse230-ch1-t2',
            number: '1.2',
            title: 'Logic Gates and Boolean Algebra',
            lessons: [
              {
                id: 'cse230-ch1-t2-l1',
                title: 'Fundamental Logic Gates',
                duration: '15 min',
                type: 'lesson',
                content: "Digital circuits are built from logic gates — electronic components that implement Boolean functions. The three fundamental gates are AND, OR, and NOT.\n\nAND gate: output is 1 only when ALL inputs are 1. Think of it as series switches — current flows only if both are closed. Boolean notation: A·B or AB.\n\nOR gate: output is 1 when ANY input is 1. Think of parallel switches — current flows if either is closed. Boolean notation: A+B.\n\nNOT gate (inverter): flips the input. 0 becomes 1, 1 becomes 0. Boolean notation: A̅ or A'.\n\nFrom these three, we derive other useful gates: NAND (NOT AND), NOR (NOT OR), XOR (exclusive OR — output 1 when inputs differ), and XNOR (exclusive NOR — output 1 when inputs match).\n\nNAND and NOR are called universal gates because any Boolean function can be built using only NAND gates (or only NOR gates). This is why NAND gates dominate modern chip design.\n\nBoolean algebra lets us simplify circuit expressions. Key laws: De Morgan's Theorems state (A·B)' = A'+B' and (A+B)' = A'·B'. These are essential for transforming between AND/OR/NOT representations.",
                keyPoints: [
                  'Three fundamental gates: AND (·), OR (+), NOT (\')',
                  'NAND and NOR are universal gates',
                  'XOR outputs 1 when inputs differ',
                  'De Morgan\'s: (AB)\' = A\'+B\' and (A+B)\' = A\'·B\'',
                  'Boolean algebra simplifies circuit design'
                ],
                flashcards: [
                  { id: 'cse230-f3', front: 'State De Morgan\'s Theorems.', back: '(A·B)\' = A\' + B\' and (A+B)\' = A\' · B\'. "Break the bar, change the operation."' },
                  { id: 'cse230-f4', front: 'Why are NAND gates called universal?', back: 'Any Boolean function can be implemented using only NAND gates.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse230-ch2',
        number: 2,
        title: 'Assembly Language Programming',
        duration: '4hr',
        topics: [
          {
            id: 'cse230-ch2-t1',
            number: '2.1',
            title: 'Instruction Set Architecture',
            lessons: [
              {
                id: 'cse230-ch2-t1-l1',
                title: 'Introduction to Assembly Language',
                duration: '20 min',
                type: 'lesson',
                content: "Assembly language is the human-readable form of machine code — the instructions that a processor directly executes. While you'll rarely write assembly in your career, understanding it gives you deep insight into how computers actually work, which makes you a better programmer in ANY language.\n\nEvery processor family has its own instruction set architecture (ISA). At ASU, you'll commonly work with ARM or x86. Both are register-based: they operate on data stored in a small number of fast storage locations called registers.\n\nAssembly instructions fall into categories. Data movement instructions (MOV, LOAD, STORE) transfer data between registers and memory. Arithmetic instructions (ADD, SUB, MUL, DIV) perform calculations. Logic instructions (AND, OR, NOT, XOR) perform bitwise operations. Control flow instructions (JUMP, BRANCH, CALL, RETURN) alter program execution order.\n\nThe fetch-decode-execute cycle is the heartbeat of any processor. The CPU fetches the next instruction from memory (pointed to by the Program Counter), decodes it to determine the operation and operands, executes it, then advances the PC to the next instruction. Modern processors pipeline these stages for speed.\n\nMemory is byte-addressable and organized into segments: code (instructions), data (global variables), heap (dynamic allocation), and stack (local variables, function calls). Understanding this layout is critical for debugging and security.",
                keyPoints: [
                  'Assembly is human-readable machine code — directly executed by the processor',
                  'Instructions categories: data movement, arithmetic, logic, control flow',
                  'Fetch-decode-execute cycle is the CPU\'s fundamental operation',
                  'Memory segments: code, data, heap, stack',
                  'Registers are the fastest storage, directly accessible by the CPU'
                ],
                flashcards: [
                  { id: 'cse230-f5', front: 'What are the four memory segments?', back: 'Code (text) segment: instructions. Data segment: global/static variables. Heap: dynamically allocated memory. Stack: local variables and function call info.' },
                  { id: 'cse230-f6', front: 'What are the three steps of the fetch-decode-execute cycle?', back: '1) Fetch instruction from memory at address in PC. 2) Decode to determine operation and operands. 3) Execute the instruction. Then increment PC.' }
                ]
              }
            ]
          },
          {
            id: 'cse230-ch2-t2',
            number: '2.2',
            title: 'Memory Hierarchy and Caching',
            lessons: [
              {
                id: 'cse230-ch2-t2-l1',
                title: 'Memory Hierarchy and Cache Design',
                duration: '18 min',
                type: 'lesson',
                content: "The memory hierarchy is one of the most important concepts in computer architecture. It exploits a fundamental tradeoff: fast memory is expensive and small, while cheap memory is slow and large.\n\nThe hierarchy from fastest to slowest: CPU registers (sub-nanosecond, bytes), L1 cache (1-2 ns, KB), L2 cache (3-10 ns, hundreds of KB), L3 cache (10-30 ns, MB), main memory/RAM (50-100 ns, GB), SSD (10-100 μs, TB), HDD (5-10 ms, TB).\n\nCaches work on two principles of locality. Temporal locality: if you accessed data recently, you'll likely access it again soon. Spatial locality: if you accessed one address, you'll likely access nearby addresses soon. This is why arrays are fast (sequential memory) and linked lists can be slow (scattered memory).\n\nWhen the CPU needs data, it first checks L1. If found (cache hit), great — fast access. If not (cache miss), it checks L2, then L3, then RAM. The hit rate is the percentage of accesses found in cache. Even a 95% hit rate means 5% of accesses pay the full RAM penalty.\n\nCache mapping strategies: direct-mapped (each memory block maps to exactly one cache line — simple but more conflicts), fully associative (any block can go anywhere — flexible but expensive), and set-associative (compromise — each block maps to a set of lines).\n\nWriting a cache-friendly program can give 10x or more speedup. Access data sequentially, minimize pointer chasing, and keep working sets small enough to fit in cache.",
                keyPoints: [
                  'Memory hierarchy trades speed for capacity: registers → L1 → L2 → L3 → RAM → SSD → HDD',
                  'Temporal locality: recently accessed data likely needed again',
                  'Spatial locality: nearby addresses likely needed soon',
                  'Cache hit rate determines effective memory speed',
                  'Cache-friendly code can be 10x+ faster than cache-unfriendly code'
                ],
                flashcards: [
                  { id: 'cse230-f7', front: 'What are temporal and spatial locality?', back: 'Temporal: recently accessed data is likely to be accessed again soon. Spatial: data near recently accessed data is likely to be accessed soon.' },
                  { id: 'cse230-f8', front: 'Name the three cache mapping strategies.', back: 'Direct-mapped (1 possible location), fully associative (any location), set-associative (one of N locations in a set).' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== FSE 100 - Introduction to Engineering ====================
  {
    id: 'fse100',
    title: 'Introduction to Engineering',
    code: 'FSE 100',
    subject: 'mae',
    description: 'Engineering problem-solving, design process, Arduino programming, sensors and actuators, prototyping, teamwork, and technical communication',
    chapters: [
      {
        id: 'fse100-ch1',
        number: 1,
        title: 'The Engineering Design Process',
        duration: '2hr',
        topics: [
          {
            id: 'fse100-ch1-t1',
            number: '1.1',
            title: 'Engineering Problem-Solving',
            lessons: [
              {
                id: 'fse100-ch1-t1-l1',
                title: 'What is Engineering?',
                duration: '12 min',
                type: 'lesson',
                content: "Engineering is the creative application of science, mathematics, and practical knowledge to solve real-world problems and improve people's lives. Unlike pure science which seeks to understand nature, engineering seeks to create things that don't yet exist.\n\nThe engineering design process is iterative and systematic: Define the problem → Research → Brainstorm solutions → Select the best solution → Build a prototype → Test and evaluate → Iterate and improve. This cycle may repeat many times before arriving at a final design.\n\nKey to good engineering is defining constraints and requirements clearly. Constraints are limitations (budget, time, materials, physics). Requirements are what the solution must do (performance specs, safety standards, user needs).\n\nEngineers work across disciplines. At ASU's Fulton Schools, you might be in Computer Science, Mechanical, Electrical, Civil, Industrial, Biomedical, or Aerospace engineering. Despite different focus areas, all engineers share the same fundamental problem-solving methodology.\n\nProfessional engineers follow a code of ethics: public safety comes first, be honest and transparent, work within your competence, and continually develop your skills. The FE (Fundamentals of Engineering) exam is the first step toward becoming a licensed Professional Engineer.",
                keyPoints: [
                  'Engineering applies science and math to solve real-world problems',
                  'Design process is iterative: define → research → brainstorm → select → build → test → improve',
                  'Constraints limit what you can do; requirements define what you must do',
                  'All engineering disciplines share the same fundamental methodology',
                  'Professional ethics: safety first, honesty, competence, continuous learning'
                ],
                flashcards: [
                  { id: 'fse100-f1', front: 'What are the steps of the engineering design process?', back: 'Define the problem → Research → Brainstorm → Select best solution → Build prototype → Test & evaluate → Iterate.' },
                  { id: 'fse100-f2', front: 'What is the difference between constraints and requirements?', back: 'Constraints are limitations (budget, time, physics). Requirements are what the solution must achieve (performance specs, safety standards).' }
                ]
              }
            ]
          },
          {
            id: 'fse100-ch1-t2',
            number: '1.2',
            title: 'Technical Communication',
            lessons: [
              {
                id: 'fse100-ch1-t2-l1',
                title: 'Engineering Documentation and Presentations',
                duration: '14 min',
                type: 'lesson',
                content: "Technical communication is as important as technical skill. The best solution in the world is worthless if you can't explain it to your team, your client, or your manager.\n\nEngineering documentation includes: design reports (formal documents describing your design process, analysis, and results), lab reports (structured accounts of experiments and findings), technical memos (concise internal communications), and specifications (precise descriptions of requirements and standards).\n\nA good technical report follows a standard structure: Title page, Abstract (one-paragraph summary), Introduction (problem statement and objectives), Background (relevant theory and prior work), Methodology (what you did), Results (what you found), Discussion (what it means), Conclusion (key takeaways), and References.\n\nTechnical presentations require different skills. Use the 10-20-30 rule: no more than 10 slides, 20 minutes, 30-point minimum font. Lead with results, not methodology. Use visuals over text. Practice enough that you don't read slides.\n\nEngineering drawings and CAD models are specialized forms of communication. They follow strict conventions (dimensioning, tolerances, title blocks) so that anyone can manufacture the part from the drawing alone.\n\nIn your FSE 100 projects, you'll practice all of these. Start building good documentation habits now — they compound throughout your career.",
                keyPoints: [
                  'Technical communication is as important as technical ability',
                  'Reports follow standard structure: Abstract → Introduction → Methodology → Results → Discussion → Conclusion',
                  '10-20-30 rule for presentations: 10 slides, 20 minutes, 30pt font minimum',
                  'Engineering drawings follow strict conventions for manufacturing',
                  'Good documentation habits compound throughout your career'
                ],
                flashcards: [
                  { id: 'fse100-f3', front: 'What is the standard structure of an engineering report?', back: 'Title, Abstract, Introduction, Background, Methodology, Results, Discussion, Conclusion, References.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'fse100-ch2',
        number: 2,
        title: 'Arduino and Embedded Systems',
        duration: '3hr',
        topics: [
          {
            id: 'fse100-ch2-t1',
            number: '2.1',
            title: 'Introduction to Arduino',
            lessons: [
              {
                id: 'fse100-ch2-t1-l1',
                title: 'Arduino Basics and Digital I/O',
                duration: '16 min',
                type: 'lesson',
                content: "Arduino is an open-source electronics platform that makes embedded systems accessible. It consists of a microcontroller board and an IDE for writing and uploading code. At ASU, Arduino is your first hands-on experience connecting software to the physical world.\n\nThe Arduino Uno has 14 digital I/O pins (6 can do PWM), 6 analog input pins, a 16 MHz processor, 32 KB flash memory, and 2 KB SRAM. It connects via USB for programming and can be powered by USB or external supply (7-12V).\n\nEvery Arduino program has two functions. setup() runs once when the board powers on — use it to configure pins and initialize settings. loop() runs repeatedly forever after setup — this is where your main logic goes.\n\nDigital I/O is binary: HIGH (5V) or LOW (0V). Use pinMode(pin, OUTPUT) to configure a pin for output, then digitalWrite(pin, HIGH/LOW) to set it. For input, use pinMode(pin, INPUT) and digitalRead(pin) to read the state.\n\nYour first program (the 'Hello World' of hardware) blinks an LED. Connect an LED with a 220Ω resistor to pin 13, then: in setup(), set pin 13 as OUTPUT. In loop(), write HIGH, delay 1000ms, write LOW, delay 1000ms. The LED blinks once per second.\n\nPWM (Pulse Width Modulation) lets digital pins simulate analog output by rapidly switching between HIGH and LOW. analogWrite(pin, value) takes 0-255, where 0=always off and 255=always on. Use PWM to dim LEDs, control motor speed, or generate audio tones.",
                keyPoints: [
                  'Arduino Uno: 14 digital I/O pins, 6 analog inputs, 16 MHz, 32 KB flash',
                  'Two required functions: setup() runs once, loop() runs forever',
                  'Digital I/O: pinMode(), digitalWrite(), digitalRead()',
                  'PWM simulates analog output: analogWrite(pin, 0-255)',
                  'Always use current-limiting resistors with LEDs (220Ω typical)'
                ],
                flashcards: [
                  { id: 'fse100-f4', front: 'What do setup() and loop() do in Arduino?', back: 'setup() runs once at power-on to configure pins and initialize. loop() runs repeatedly forever — contains your main program logic.' },
                  { id: 'fse100-f5', front: 'What is PWM and what values does analogWrite() accept?', back: 'PWM (Pulse Width Modulation) rapidly switches between HIGH/LOW to simulate analog values. analogWrite(pin, 0-255) where 0=0% duty and 255=100% duty.' }
                ]
              }
            ]
          },
          {
            id: 'fse100-ch2-t2',
            number: '2.2',
            title: 'Sensors and Actuators',
            lessons: [
              {
                id: 'fse100-ch2-t2-l1',
                title: 'Working with Sensors',
                duration: '15 min',
                type: 'lesson',
                content: "Sensors convert physical phenomena into electrical signals that a microcontroller can read. They are how your Arduino perceives the world.\n\nAnalog sensors produce a continuous voltage proportional to the measured quantity. The Arduino's ADC (Analog-to-Digital Converter) converts this to a digital value 0-1023 (10-bit resolution). analogRead(pin) returns this value. Common analog sensors: temperature (TMP36, thermistor), light (photoresistor/LDR), potentiometer (rotary position), force-sensitive resistor.\n\nDigital sensors output HIGH or LOW, or communicate via protocols (I2C, SPI, UART). Common digital sensors: push buttons, PIR motion detectors, ultrasonic distance (HC-SR04), DHT11 temperature/humidity.\n\nThe ultrasonic sensor HC-SR04 is particularly fun: it sends a sound pulse and measures the echo time. Distance = (time × speed_of_sound) / 2. The division by 2 accounts for the round trip.\n\nActuators convert electrical signals into physical action. Servos rotate to a specific angle (0-180°). DC motors spin continuously. Stepper motors rotate in precise steps. Relays switch high-power circuits. Use the Servo library: myServo.attach(pin), myServo.write(angle).\n\nAlways check your sensor's datasheet for voltage requirements, output range, and timing specifications. Never connect a 5V sensor to a 3.3V-only board without a level shifter.",
                keyPoints: [
                  'Analog sensors: continuous voltage, read with analogRead() → 0-1023',
                  'Digital sensors: HIGH/LOW or protocol-based (I2C, SPI, UART)',
                  'Ultrasonic distance: distance = (echo_time × speed_of_sound) / 2',
                  'Actuators: servos (angle), DC motors (speed), steppers (precision), relays (switching)',
                  'Always check datasheets for voltage requirements and output specifications'
                ],
                flashcards: [
                  { id: 'fse100-f6', front: 'What does analogRead() return and what is its resolution?', back: 'Returns 0-1023 (10-bit ADC). Maps 0V to 0 and 5V to 1023.' },
                  { id: 'fse100-f7', front: 'How does an ultrasonic sensor measure distance?', back: 'Sends a sound pulse, measures echo return time. Distance = (time × 343 m/s) / 2 (divide by 2 for round trip).' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== BME 111 - Introduction to Biomedical Engineering ====================
  {
    id: 'bme111',
    title: 'Introduction to Biomedical Engineering',
    code: 'BME 111',
    subject: 'bme',
    description: 'Fundamentals of biomedical engineering including anatomy for engineers, medical instrumentation, biomaterials, imaging systems, and bioethics',
    chapters: [
      {
        id: 'bme111-ch1',
        number: 1,
        title: 'Foundations of Biomedical Engineering',
        duration: '2.5hr',
        topics: [
          {
            id: 'bme111-ch1-t1',
            number: '1.1',
            title: 'What is Biomedical Engineering?',
            lessons: [
              {
                id: 'bme111-ch1-t1-l1',
                title: 'BME Overview and Career Paths',
                duration: '14 min',
                type: 'lesson',
                content: "Biomedical engineering sits at the intersection of engineering, biology, and medicine. BME engineers design devices, systems, and processes that improve healthcare — from artificial organs to diagnostic imaging to drug delivery systems.\n\nKey BME subdisciplines include: Biomechanics (applying mechanics to biological systems — joint replacements, prosthetics, injury analysis), Biomaterials (designing materials compatible with the body — implants, tissue scaffolds, drug coatings), Medical Imaging (MRI, CT, ultrasound, X-ray — building and improving the machines that see inside the body), Bioinstrumentation (designing sensors and devices for measuring physiological signals — ECG, EEG, pulse oximeters), and Tissue Engineering (growing replacement tissues and organs in the lab).\n\nBME at ASU is housed in the School of Biological and Health Systems Engineering within the Fulton Schools. You'll take core engineering math and science courses (calculus, physics, chemistry) alongside biology, physiology, and specialized BME courses.\n\nCareer paths are diverse: medical device companies (Medtronic, Abbott, Boston Scientific), pharmaceutical companies, hospitals (clinical engineering), research labs, regulatory agencies (FDA), and startups. BME graduates also commonly pursue medical school, as the engineering background provides a strong analytical foundation.\n\nThe field is growing rapidly — an aging population, advances in genomics, and the rise of wearable health tech are creating enormous demand for BME-trained engineers.",
                keyPoints: [
                  'BME combines engineering, biology, and medicine to improve healthcare',
                  'Subdisciplines: biomechanics, biomaterials, medical imaging, bioinstrumentation, tissue engineering',
                  'Careers span medical devices, pharma, hospitals, research, FDA, startups',
                  'Core coursework includes math, physics, chemistry, biology, and physiology',
                  'Growing field driven by aging population, genomics, and wearable health tech'
                ],
                flashcards: [
                  { id: 'bme111-f1', front: 'Name five subdisciplines of biomedical engineering.', back: 'Biomechanics, biomaterials, medical imaging, bioinstrumentation, and tissue engineering.' },
                  { id: 'bme111-f2', front: 'What regulatory agency oversees medical devices in the US?', back: 'The FDA (Food and Drug Administration).' }
                ]
              }
            ]
          },
          {
            id: 'bme111-ch1-t2',
            number: '1.2',
            title: 'Anatomy and Physiology for Engineers',
            lessons: [
              {
                id: 'bme111-ch1-t2-l1',
                title: 'The Human Body as an Engineering System',
                duration: '18 min',
                type: 'lesson',
                content: "As a biomedical engineer, you need to understand the body as a system of interconnected subsystems. Let's frame human physiology in engineering terms.\n\nThe cardiovascular system is a fluid transport network. The heart is a dual pump (left and right sides) generating pressure differentials that drive blood flow. Cardiac output (CO) = Heart Rate × Stroke Volume, typically about 5 L/min at rest. Blood pressure follows Ohm's law analog: ΔP = Q × R (pressure drop = flow × resistance).\n\nThe respiratory system is a gas exchange system. Lungs have roughly 300 million alveoli providing about 70 m² of surface area for gas exchange. Oxygen diffuses from alveoli to blood capillaries following Fick's law: J = -D × (dC/dx), where J is flux, D is diffusivity, and dC/dx is the concentration gradient.\n\nThe musculoskeletal system is a mechanical framework. Bones are composite materials (collagen + hydroxyapatite) optimized for strength-to-weight ratio. Muscles are linear actuators that can only pull (contract), which is why they come in opposing pairs (biceps/triceps). Joints are bearings with synovial fluid as lubricant.\n\nThe nervous system is an electrical signaling network. Neurons transmit signals as action potentials — voltage spikes traveling along axons at 1-100 m/s. The brain processes 10^16 operations per second using only about 20 watts of power — far more efficient than any computer.\n\nUnderstanding these systems in engineering terms lets you identify opportunities for intervention: where can a device, material, or algorithm improve function?",
                keyPoints: [
                  'Cardiovascular: dual pump system, CO = HR × SV, ΔP = Q × R',
                  'Respiratory: 300M alveoli, 70 m² surface area, gas exchange by Fick\'s law',
                  'Musculoskeletal: bones are composites, muscles are pull-only actuators',
                  'Nervous system: action potentials at 1-100 m/s, brain uses ~20W',
                  'Engineering perspective identifies intervention opportunities'
                ],
                flashcards: [
                  { id: 'bme111-f3', front: 'What is the engineering analog of blood pressure and flow?', back: 'ΔP = Q × R (Ohm\'s law analog). Pressure difference = Flow rate × Vascular resistance.' },
                  { id: 'bme111-f4', front: 'What law governs gas exchange in the lungs?', back: 'Fick\'s law of diffusion: J = -D × (dC/dx). Flux is proportional to the concentration gradient.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'bme111-ch2',
        number: 2,
        title: 'Medical Devices and Biomaterials',
        duration: '3hr',
        topics: [
          {
            id: 'bme111-ch2-t1',
            number: '2.1',
            title: 'Medical Instrumentation',
            lessons: [
              {
                id: 'bme111-ch2-t1-l1',
                title: 'Biosensors and Physiological Measurement',
                duration: '16 min',
                type: 'lesson',
                content: "Medical instruments measure physiological signals to diagnose disease, monitor patients, and guide treatment. As a BME, you'll design, improve, and troubleshoot these devices.\n\nThe ECG (Electrocardiogram) measures the electrical activity of the heart using electrodes on the skin. The signal has characteristic waves: P wave (atrial depolarization), QRS complex (ventricular depolarization), and T wave (ventricular repolarization). A standard 12-lead ECG gives a comprehensive 3D view of cardiac electrical activity. Signal amplitude is typically 1-5 mV.\n\nPulse oximetry measures blood oxygen saturation (SpO2) using two wavelengths of light — red (660nm) and infrared (940nm). Oxyhemoglobin and deoxyhemoglobin absorb these wavelengths differently. By measuring the ratio of transmitted light, the device calculates SpO2. Normal is 95-100%.\n\nBlood pressure monitors measure systolic (heart contracting, ~120 mmHg) and diastolic (heart relaxing, ~80 mmHg) pressure. Oscillometric methods detect pressure oscillations in the cuff as it deflates. The point of maximum oscillation corresponds to mean arterial pressure.\n\nThe EEG (Electroencephalogram) measures brain electrical activity through scalp electrodes. Signals are very small (microvolts) and categorized by frequency: delta (0.5-4 Hz, deep sleep), theta (4-8 Hz, drowsiness), alpha (8-13 Hz, relaxed), beta (13-30 Hz, active thinking).\n\nAll biosensors face common challenges: noise from movement artifacts, electromagnetic interference, electrode-skin impedance, and the need for biocompatible materials in contact with the body.",
                keyPoints: [
                  'ECG: P wave (atria), QRS (ventricles depolarize), T wave (ventricles repolarize), 1-5 mV',
                  'Pulse oximetry: red (660nm) and IR (940nm) light, ratio gives SpO2, normal 95-100%',
                  'Blood pressure: systolic ~120, diastolic ~80 mmHg, oscillometric method',
                  'EEG: brain waves in microvolts — delta, theta, alpha, beta bands',
                  'Common challenges: noise, EMI, electrode impedance, biocompatibility'
                ],
                flashcards: [
                  { id: 'bme111-f5', front: 'What do the P wave, QRS complex, and T wave represent in an ECG?', back: 'P wave: atrial depolarization. QRS complex: ventricular depolarization. T wave: ventricular repolarization.' },
                  { id: 'bme111-f6', front: 'How does pulse oximetry work?', back: 'Uses red (660nm) and infrared (940nm) light. Oxygenated and deoxygenated hemoglobin absorb differently at these wavelengths. The absorption ratio determines SpO2.' }
                ]
              }
            ]
          },
          {
            id: 'bme111-ch2-t2',
            number: '2.2',
            title: 'Biomaterials',
            lessons: [
              {
                id: 'bme111-ch2-t2-l1',
                title: 'Materials for Medical Applications',
                duration: '15 min',
                type: 'lesson',
                content: "Biomaterials are materials designed to interact with biological systems for medical purposes. The key requirement beyond mechanical performance is biocompatibility — the material must not cause harmful immune responses, toxicity, or rejection.\n\nMetals are used for load-bearing implants. Titanium alloys (Ti-6Al-4V) dominate for joint replacements and dental implants because they form a passive oxide layer that is extremely biocompatible. Stainless steel (316L) is used for temporary implants (plates, screws) and surgical instruments. Cobalt-chromium alloys excel in wear-resistant applications like hip joint bearing surfaces.\n\nPolymers range from soft (silicone for breast implants, contact lenses) to hard (UHMWPE for joint bearing surfaces, PMMA for bone cement). Biodegradable polymers (PLA, PGA, PLGA) are exciting because they dissolve over time as tissue heals — used in sutures, drug delivery, and tissue engineering scaffolds.\n\nCeramics are used where hardness, wear resistance, and biocompatibility matter. Hydroxyapatite (the mineral in bone) coats metal implants to promote bone bonding. Alumina and zirconia are used for bearing surfaces in joint replacements. Bioglass bonds directly to bone and stimulates healing.\n\nThe FDA classifies medical devices into three classes based on risk. Class I (low risk: bandages, tongue depressors) requires general controls. Class II (moderate: powered wheelchairs, pregnancy tests) needs 510(k) clearance showing substantial equivalence to existing devices. Class III (high risk: pacemakers, artificial hearts) requires rigorous Premarket Approval (PMA) with clinical trials.",
                keyPoints: [
                  'Biocompatibility: material must not cause harmful immune response or toxicity',
                  'Metals: titanium (most biocompatible), stainless steel, cobalt-chromium',
                  'Polymers: silicone (soft), UHMWPE (hard), PLA/PGA (biodegradable)',
                  'Ceramics: hydroxyapatite (bone bonding), alumina/zirconia (wear surfaces)',
                  'FDA classes: I (general), II (510k clearance), III (PMA with clinical trials)'
                ],
                flashcards: [
                  { id: 'bme111-f7', front: 'Why is titanium the most popular metal for implants?', back: 'It forms a passive oxide layer (TiO2) that is extremely biocompatible, has excellent strength-to-weight ratio, and is corrosion resistant.' },
                  { id: 'bme111-f8', front: 'What are the three FDA device classes?', back: 'Class I (low risk, general controls), Class II (moderate risk, 510(k) clearance), Class III (high risk, PMA with clinical trials).' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== MSE 250 - Introduction to Materials Science ====================
  {
    id: 'mse250',
    title: 'Introduction to Materials Science and Engineering',
    code: 'MSE 250',
    subject: 'mse',
    description: 'Atomic structure, crystal structures, defects, phase diagrams, mechanical properties, thermal and electrical properties, and material selection for engineering design',
    chapters: [
      {
        id: 'mse250-ch1',
        number: 1,
        title: 'Atomic Structure and Bonding',
        duration: '2.5hr',
        topics: [
          {
            id: 'mse250-ch1-t1',
            number: '1.1',
            title: 'Atomic Bonding in Solids',
            lessons: [
              {
                id: 'mse250-ch1-t1-l1',
                title: 'Types of Atomic Bonds',
                duration: '16 min',
                type: 'lesson',
                content: "Materials science is about understanding WHY materials behave the way they do — and it all starts at the atomic level. The properties of every material (strength, conductivity, melting point) are determined by how its atoms are bonded and arranged.\n\nIonic bonds form when atoms transfer electrons, creating positive and negative ions that attract electrostatically. Example: NaCl. Properties: high melting point, brittle, electrically insulating as solid but conductive when dissolved or melted, transparent.\n\nCovalent bonds form when atoms share electrons. Example: diamond (C-C bonds), silicon. Properties: very hard, high melting point, typically poor electrical conductors (semiconductors are a special case). The directionality of covalent bonds determines molecular geometry.\n\nMetallic bonds occur in metals where valence electrons are delocalized — shared among all atoms in a 'sea of electrons.' This electron sea explains why metals are: electrically and thermally conductive (electrons carry charge and heat), ductile and malleable (atoms can slide past each other without breaking bonds), and shiny (free electrons absorb and re-emit light).\n\nVan der Waals bonds are weak secondary bonds between molecules. London dispersion forces (temporary dipoles) exist between all atoms. Dipole-dipole forces act between polar molecules. Hydrogen bonds (strong dipole-dipole between H and N/O/F) give water its unique properties.\n\nBond energy determines melting point: stronger bonds = higher melting point. Ionic ceramics melt at 1000-3000°C, metals at 200-3400°C, and polymers (held by van der Waals) at 100-400°C.",
                keyPoints: [
                  'Ionic: electron transfer, high melting point, brittle, insulating',
                  'Covalent: electron sharing, directional, hard, typically poor conductors',
                  'Metallic: delocalized electron sea → conductive, ductile, shiny',
                  'Van der Waals: weak secondary bonds (London, dipole-dipole, hydrogen)',
                  'Bond energy determines melting point: stronger bonds = higher temperature'
                ],
                tips: ['Remember metals are conductive because of the electron sea model. The delocalized electrons carry both electricity and heat.'],
                flashcards: [
                  { id: 'mse250-f1', front: 'Why are metals electrically and thermally conductive?', back: 'Metallic bonding creates a "sea" of delocalized electrons that are free to carry charge (electricity) and kinetic energy (heat).' },
                  { id: 'mse250-f2', front: 'What determines a material\'s melting point at the atomic level?', back: 'Bond energy. Stronger bonds require more thermal energy to break, resulting in higher melting points.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mse250-ch2',
        number: 2,
        title: 'Crystal Structures and Defects',
        duration: '3hr',
        topics: [
          {
            id: 'mse250-ch2-t1',
            number: '2.1',
            title: 'Crystal Structures',
            lessons: [
              {
                id: 'mse250-ch2-t1-l1',
                title: 'Unit Cells and Crystal Systems',
                duration: '18 min',
                type: 'lesson',
                content: "Most engineering metals and ceramics are crystalline — their atoms are arranged in a repeating 3D pattern. Understanding crystal structure is essential because it directly determines mechanical properties, deformation behavior, and phase transformations.\n\nThe unit cell is the smallest repeating unit of a crystal. Three structures dominate engineering metals:\n\nFCC (Face-Centered Cubic): atoms at corners and face centers. 4 atoms per unit cell. Packing factor = 0.74 (most efficient). Examples: aluminum, copper, gold, nickel, austenitic steel. FCC metals are typically ductile with many slip systems.\n\nBCC (Body-Centered Cubic): atoms at corners and one at the body center. 2 atoms per unit cell. Packing factor = 0.68. Examples: iron (below 912°C), chromium, tungsten, molybdenum. BCC metals are stronger but less ductile than FCC.\n\nHCP (Hexagonal Close-Packed): hexagonal arrangement with close-packed planes. 6 atoms per unit cell. Packing factor = 0.74 (same as FCC). Examples: titanium, zinc, magnesium. HCP metals have limited ductility due to fewer slip systems.\n\nMiller indices describe crystal directions [uvw] and planes (hkl). They are essential for describing slip systems, diffraction patterns, and anisotropic properties. The recipe for Miller indices of a plane: find intercepts on crystal axes, take reciprocals, clear fractions.\n\nThe relationship between crystal structure and properties is deterministic. When iron transforms from BCC to FCC at 912°C, its density increases (FCC packs more efficiently) and its magnetic properties change dramatically.",
                keyPoints: [
                  'FCC: face-centered cubic, 4 atoms/cell, APF=0.74, ductile (Al, Cu, Au, Ni)',
                  'BCC: body-centered cubic, 2 atoms/cell, APF=0.68, strong (Fe, Cr, W)',
                  'HCP: hexagonal close-packed, 6 atoms/cell, APF=0.74, limited ductility (Ti, Zn, Mg)',
                  'Miller indices describe directions [uvw] and planes (hkl)',
                  'Crystal structure directly determines mechanical properties and deformation behavior'
                ],
                flashcards: [
                  { id: 'mse250-f3', front: 'Which crystal structure is most ductile and why?', back: 'FCC, because it has the most slip systems (12 slip systems: 4 close-packed planes × 3 directions each), allowing easier plastic deformation.' },
                  { id: 'mse250-f4', front: 'What are the three common metal crystal structures and their packing factors?', back: 'FCC: 0.74, BCC: 0.68, HCP: 0.74. FCC and HCP are equally efficient; BCC is less dense.' }
                ]
              }
            ]
          },
          {
            id: 'mse250-ch2-t2',
            number: '2.2',
            title: 'Mechanical Properties',
            lessons: [
              {
                id: 'mse250-ch2-t2-l1',
                title: 'Stress, Strain, and the Tensile Test',
                duration: '20 min',
                type: 'lesson',
                content: "The tensile test is the most fundamental mechanical test in materials engineering. A specimen is pulled in tension while measuring force and elongation. From these we calculate engineering stress and strain.\n\nEngineering stress σ = F/A₀ (force divided by original cross-sectional area). Units: Pa, MPa, GPa, or psi. Engineering strain ε = ΔL/L₀ = (L - L₀)/L₀ (change in length divided by original length). Strain is dimensionless.\n\nThe stress-strain curve reveals key material properties. The initial linear region follows Hooke's Law: σ = Eε, where E is Young's modulus (elastic modulus) — the stiffness of the material. Steel: E ≈ 200 GPa. Aluminum: E ≈ 70 GPa. Rubber: E ≈ 0.01 GPa.\n\nThe yield strength σ_y is where permanent deformation begins — the material won't spring back. The 0.2% offset method defines yield strength precisely: draw a line parallel to the elastic region starting at 0.2% strain; where it intersects the curve is σ_y.\n\nUltimate tensile strength (UTS) is the maximum stress the material can withstand. Beyond UTS, necking begins — the specimen develops a localized thin region. Fracture occurs when the neck can no longer support the load.\n\nDuctility is measured by percent elongation (%EL = (L_f - L₀)/L₀ × 100) or percent reduction in area. Ductile materials (metals) show large deformation before fracture. Brittle materials (ceramics, glass) fracture suddenly with little plastic deformation.\n\nToughness is the total energy absorbed before fracture — the area under the entire stress-strain curve. Resilience is energy absorbed in the elastic region only. Strong AND ductile materials have the highest toughness.",
                keyPoints: [
                  'Stress σ = F/A₀, Strain ε = ΔL/L₀',
                  'Hooke\'s Law: σ = Eε in elastic region; E = Young\'s modulus (stiffness)',
                  'Yield strength: onset of permanent deformation (0.2% offset method)',
                  'UTS: maximum stress; necking begins beyond UTS',
                  'Ductility: %EL; Toughness: area under stress-strain curve'
                ],
                tips: ['On exams, always specify units for stress (MPa or GPa) and remember strain is dimensionless (no units). This is a common point deduction.'],
                flashcards: [
                  { id: 'mse250-f5', front: 'What does Young\'s modulus (E) measure?', back: 'Stiffness — the resistance to elastic deformation. Defined as the slope of the linear (elastic) region of the stress-strain curve: E = σ/ε.' },
                  { id: 'mse250-f6', front: 'What is the 0.2% offset method?', back: 'A method to determine yield strength: draw a line parallel to the elastic region starting at 0.2% strain (0.002). Its intersection with the stress-strain curve defines σ_y.' }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
