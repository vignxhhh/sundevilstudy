import { Course } from '@/types/course';

export const moreMathScienceCourses: Course[] = [
  // ==================== MAT 170 - Precalculus ====================
  {
    id: 'precalc',
    title: 'Precalculus',
    code: 'MAT 170',
    subject: 'math',
    description: 'Functions, polynomial and rational functions, exponential and logarithmic functions, trigonometry, analytic geometry',
    chapters: [
      {
        id: 'precalc-ch1',
        number: 1,
        title: 'Functions and Their Graphs',
        duration: '3hr',
        topics: [
          {
            id: 'precalc-ch1-t1',
            number: '1.1',
            title: 'What Is a Function?',
            lessons: [
              {
                id: 'precalc-ch1-t1-l1',
                title: 'Definition and Notation of Functions',
                duration: '14 min',
                type: 'lesson',
                content: "A function is a rule that assigns to each input value exactly one output value. We write f(x) to denote the output of function f when the input is x. The set of all valid inputs is the domain, and the set of all possible outputs is the range.\n\nFor example, f(x) = x² + 1 takes any real number x, squares it, and adds 1. The domain is all real numbers because you can square any number. The range is [1, ∞) because x² is always ≥ 0, so x² + 1 is always ≥ 1.\n\nThe vertical line test tells you whether a graph represents a function: if any vertical line crosses the graph more than once, it is NOT a function. A circle fails this test—for a given x, there can be two y-values.\n\nFunction notation is powerful because it lets us evaluate, compose, and transform functions systematically. When you see f(3), you substitute x = 3 into the rule. When you see f(a + h), you substitute x = a + h.\n\nCommon domain restrictions to watch for: you cannot divide by zero, and you cannot take the square root (or any even root) of a negative number in the real number system. For example, f(x) = 1/(x − 2) has domain all reals except x = 2, and g(x) = √(x − 5) has domain x ≥ 5.",
                keyPoints: [
                  'A function assigns exactly one output to each input',
                  'Domain = set of valid inputs; Range = set of outputs',
                  'Vertical line test: if a vertical line hits the graph twice, it is not a function',
                  'Common domain restrictions: no division by zero, no square root of negatives'
                ],
                tips: ['Always check for division by zero and even roots of negatives when finding domains.'],
                flashcards: [
                  { id: 'precalc-fc1', front: 'What is the vertical line test?', back: 'If any vertical line intersects the graph in more than one point, the graph does NOT represent a function.' },
                  { id: 'precalc-fc2', front: 'What is the domain of f(x) = √(x − 3)?', back: 'x ≥ 3, or in interval notation [3, ∞). The expression under the square root must be non-negative.' },
                  { id: 'precalc-fc3', front: 'What is the domain of f(x) = 1/(x² − 4)?', back: 'All real numbers except x = 2 and x = −2, since x² − 4 = (x−2)(x+2) = 0 at those values.' }
                ]
              },
              {
                id: 'precalc-ch1-t1-l2',
                title: 'Transformations of Functions',
                duration: '16 min',
                type: 'lesson',
                content: "Understanding transformations lets you graph almost any function quickly by starting from a parent function and applying shifts, stretches, and reflections.\n\nVertical shifts: y = f(x) + k shifts the graph UP by k units (if k > 0) or DOWN by |k| units (if k < 0). Example: y = x² + 3 shifts the parabola up 3.\n\nHorizontal shifts: y = f(x − h) shifts the graph RIGHT by h units. Note the minus sign! y = (x − 2)² shifts right 2, while y = (x + 2)² = (x − (−2))² shifts left 2.\n\nVertical stretch/compression: y = a·f(x). If |a| > 1, the graph stretches vertically (taller). If 0 < |a| < 1, it compresses (shorter). If a < 0, the graph reflects across the x-axis.\n\nHorizontal stretch/compression: y = f(bx). If |b| > 1, the graph compresses horizontally (narrower). If 0 < |b| < 1, it stretches (wider). If b < 0, the graph reflects across the y-axis.\n\nOrder of transformations matters. Apply them in this sequence: (1) Horizontal shifts, (2) Horizontal stretch/reflect, (3) Vertical stretch/reflect, (4) Vertical shifts. This HSRV order ensures accuracy.\n\nThe parent functions you must know: y = x (line), y = x² (parabola), y = x³ (cubic), y = √x (square root), y = |x| (absolute value), y = 1/x (reciprocal).",
                keyPoints: [
                  'f(x) + k shifts up/down; f(x − h) shifts right by h',
                  'a·f(x) stretches vertically if |a|>1, compresses if |a|<1',
                  'Negative a reflects over x-axis; f(−x) reflects over y-axis',
                  'Apply in order: horizontal shift → horizontal stretch → vertical stretch → vertical shift'
                ],
                tips: ['Remember: horizontal shifts work opposite to what you might expect. f(x − 3) goes RIGHT, not left.'],
                flashcards: [
                  { id: 'precalc-fc4', front: 'How does y = f(x − 5) + 2 transform y = f(x)?', back: 'Shift RIGHT 5 units and UP 2 units.' },
                  { id: 'precalc-fc5', front: 'What does y = −3f(x) do to the graph of f?', back: 'Reflects across the x-axis (due to the negative) and stretches vertically by a factor of 3.' }
                ]
              }
            ]
          },
          {
            id: 'precalc-ch1-t2',
            number: '1.2',
            title: 'Polynomial and Rational Functions',
            lessons: [
              {
                id: 'precalc-ch1-t2-l1',
                title: 'Polynomial Functions and End Behavior',
                duration: '15 min',
                type: 'lesson',
                content: "A polynomial function has the form f(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀, where n is a non-negative integer and aₙ ≠ 0. The degree n and leading coefficient aₙ determine the function's end behavior.\n\nEnd behavior rules:\n• Odd degree, positive leading coefficient: falls left, rises right (like x³)\n• Odd degree, negative leading coefficient: rises left, falls right (like −x³)\n• Even degree, positive leading coefficient: rises both sides (like x²)\n• Even degree, negative leading coefficient: falls both sides (like −x²)\n\nZeros (roots) of a polynomial are the x-values where f(x) = 0. A polynomial of degree n has at most n real zeros. The multiplicity of a zero affects the graph's behavior at that point:\n• Odd multiplicity: the graph crosses the x-axis\n• Even multiplicity: the graph touches and bounces off the x-axis\n\nThe Fundamental Theorem of Algebra guarantees that a degree-n polynomial has exactly n zeros (counting complex zeros and multiplicity). For real coefficients, complex zeros come in conjugate pairs: if 3 + 2i is a zero, then 3 − 2i must also be a zero.\n\nTo sketch a polynomial: (1) Find the zeros and their multiplicities, (2) Determine end behavior from degree and leading coefficient, (3) Plot a few additional points, (4) Connect smoothly.",
                keyPoints: [
                  'Degree and leading coefficient determine end behavior',
                  'A degree-n polynomial has at most n real zeros',
                  'Odd multiplicity: crosses x-axis; Even multiplicity: bounces off',
                  'Complex zeros come in conjugate pairs for real-coefficient polynomials'
                ],
                flashcards: [
                  { id: 'precalc-fc6', front: 'What is the end behavior of f(x) = −2x⁵ + 3x² − 1?', back: 'Odd degree (5), negative leading coefficient (−2): rises left, falls right.' },
                  { id: 'precalc-fc7', front: 'If f(x) = (x − 1)²(x + 3), what happens at x = 1?', back: 'The graph touches and bounces off the x-axis at x = 1 (even multiplicity 2), and crosses through at x = −3 (odd multiplicity 1).' }
                ]
              },
              {
                id: 'precalc-ch1-t2-l2',
                title: 'Rational Functions and Asymptotes',
                duration: '18 min',
                type: 'lesson',
                content: "A rational function is a ratio of two polynomials: f(x) = P(x)/Q(x). The key features to analyze are vertical asymptotes, horizontal asymptotes, holes, and intercepts.\n\nVertical asymptotes occur where the denominator equals zero AND the factor does not cancel with the numerator. If a factor cancels, you get a hole (removable discontinuity) instead. For f(x) = (x−1)/((x−1)(x+2)), the (x−1) cancels giving a hole at x = 1, and x = −2 is a vertical asymptote.\n\nHorizontal asymptote rules (compare degree of numerator n to degree of denominator m):\n• If n < m: y = 0 is the horizontal asymptote\n• If n = m: y = (leading coeff of numerator)/(leading coeff of denominator)\n• If n > m: no horizontal asymptote (check for slant/oblique asymptote if n = m + 1)\n\nSlant asymptotes occur when the degree of the numerator is exactly one more than the denominator. Perform polynomial long division to find the equation of the slant asymptote.\n\nTo graph a rational function: (1) Factor numerator and denominator completely, (2) Find and cancel common factors (holes), (3) Find vertical asymptotes from remaining denominator zeros, (4) Determine horizontal/slant asymptote, (5) Find x-intercepts from numerator zeros, (6) Find y-intercept by evaluating f(0), (7) Test points in each interval.",
                keyPoints: [
                  'Vertical asymptotes: denominator = 0 (after cancellation)',
                  'Holes: common factors that cancel between numerator and denominator',
                  'HA rules: n < m → y = 0; n = m → y = aₙ/bₘ; n > m → no HA',
                  'Slant asymptote when degree of numerator = degree of denominator + 1'
                ],
                tips: ['Always factor completely FIRST. Many students miss holes because they skip factoring.'],
                flashcards: [
                  { id: 'precalc-fc8', front: 'Find the horizontal asymptote of f(x) = (3x² + 1)/(5x² − 2)', back: 'Degrees are equal (both 2), so HA is y = 3/5.' },
                  { id: 'precalc-fc9', front: 'Does f(x) = (x² + 1)/(x − 1) have a horizontal or slant asymptote?', back: 'Slant asymptote (degree 2 over degree 1). Divide: x² + 1 ÷ (x−1) = x + 1 + 2/(x−1). The slant asymptote is y = x + 1.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'precalc-ch2',
        number: 2,
        title: 'Exponential and Logarithmic Functions',
        duration: '3hr',
        topics: [
          {
            id: 'precalc-ch2-t1',
            number: '2.1',
            title: 'Exponential Functions',
            lessons: [
              {
                id: 'precalc-ch2-t1-l1',
                title: 'Exponential Growth and Decay',
                duration: '14 min',
                type: 'lesson',
                content: "An exponential function has the form f(x) = a·bˣ, where a ≠ 0, b > 0, and b ≠ 1. The base b determines whether the function models growth or decay:\n• If b > 1: exponential growth (the function increases rapidly)\n• If 0 < b < 1: exponential decay (the function decreases toward zero)\n\nThe number e ≈ 2.71828 is the most important base in mathematics and science. It arises naturally in continuous growth processes. The function f(x) = eˣ is called the natural exponential function.\n\nProperties of exponential functions:\n• Domain: all real numbers (−∞, ∞)\n• Range: (0, ∞) for a > 0; (−∞, 0) for a < 0\n• The graph always passes through (0, a) since b⁰ = 1\n• Horizontal asymptote at y = 0\n• The function is always positive (if a > 0) — it never touches the x-axis\n\nApplications in engineering:\n• Population growth: P(t) = P₀·eʳᵗ where r is the growth rate\n• Radioactive decay: N(t) = N₀·e⁻λᵗ where λ is the decay constant\n• Compound interest: A = P(1 + r/n)ⁿᵗ, and continuously: A = Peʳᵗ\n• Capacitor discharge: V(t) = V₀·e⁻ᵗ/ᴿᶜ (RC circuit)\n\nThe half-life formula is particularly important: t₁/₂ = ln(2)/λ. This tells you how long it takes for half the material to decay.",
                keyPoints: [
                  'b > 1 gives growth; 0 < b < 1 gives decay',
                  'e ≈ 2.71828 is the natural base for continuous processes',
                  'Domain: all reals; Range: (0, ∞); HA at y = 0',
                  'Half-life: t₁/₂ = ln(2)/λ'
                ],
                flashcards: [
                  { id: 'precalc-fc10', front: 'What is the half-life of a substance with decay constant λ = 0.05?', back: 't₁/₂ = ln(2)/0.05 = 0.693/0.05 ≈ 13.86 time units.' },
                  { id: 'precalc-fc11', front: 'If $1000 is invested at 5% compounded continuously, what is the amount after 10 years?', back: 'A = 1000·e^(0.05·10) = 1000·e^0.5 ≈ 1000 × 1.6487 = $1,648.72' }
                ]
              }
            ]
          },
          {
            id: 'precalc-ch2-t2',
            number: '2.2',
            title: 'Logarithmic Functions',
            lessons: [
              {
                id: 'precalc-ch2-t2-l1',
                title: 'Logarithms: Definition and Properties',
                duration: '16 min',
                type: 'lesson',
                content: "The logarithm is the inverse of exponentiation. If bˣ = y, then log_b(y) = x. In words: log base b of y asks 'what power of b gives y?'\n\nSpecial logarithms:\n• log(x) = log₁₀(x) — common logarithm\n• ln(x) = logₑ(x) — natural logarithm (used most in calculus and engineering)\n\nFundamental properties (these MUST be memorized):\n1. log_b(1) = 0 (because b⁰ = 1)\n2. log_b(b) = 1 (because b¹ = b)\n3. log_b(MN) = log_b(M) + log_b(N) — Product Rule\n4. log_b(M/N) = log_b(M) − log_b(N) — Quotient Rule\n5. log_b(Mᵖ) = p·log_b(M) — Power Rule\n6. b^(log_b(x)) = x and log_b(bˣ) = x — Inverse Properties\n\nChange of base formula: log_b(x) = ln(x)/ln(b) = log(x)/log(b). This lets you evaluate any logarithm using your calculator's ln or log button.\n\nSolving exponential equations: Take ln (or log) of both sides.\nExample: 5ˣ = 20 → x·ln(5) = ln(20) → x = ln(20)/ln(5) ≈ 1.861\n\nSolving logarithmic equations: Convert to exponential form.\nExample: log₂(x − 3) = 4 → x − 3 = 2⁴ = 16 → x = 19. Always check that your answer is in the domain (argument must be positive).",
                keyPoints: [
                  'log_b(y) = x means bˣ = y',
                  'Product, Quotient, and Power Rules are essential',
                  'Change of base: log_b(x) = ln(x)/ln(b)',
                  'Always check domain: argument of log must be positive'
                ],
                tips: ['When solving log equations, always verify your answer by substituting back. Extraneous solutions are common because the domain of log is restricted to positive numbers.'],
                flashcards: [
                  { id: 'precalc-fc12', front: 'Expand: ln(x³y/z²)', back: 'Using log properties: 3·ln(x) + ln(y) − 2·ln(z)' },
                  { id: 'precalc-fc13', front: 'Solve: 3^(2x−1) = 27', back: '27 = 3³, so 3^(2x−1) = 3³. Therefore 2x − 1 = 3, so x = 2.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'precalc-ch3',
        number: 3,
        title: 'Trigonometry',
        duration: '4hr',
        topics: [
          {
            id: 'precalc-ch3-t1',
            number: '3.1',
            title: 'Trigonometric Functions',
            lessons: [
              {
                id: 'precalc-ch3-t1-l1',
                title: 'Unit Circle and Trig Definitions',
                duration: '18 min',
                type: 'lesson',
                content: "The unit circle is a circle of radius 1 centered at the origin. Every angle θ corresponds to a point (cos θ, sin θ) on this circle. This is the foundation of all trigonometry.\n\nThe six trigonometric functions:\n• sin θ = y-coordinate on unit circle = opposite/hypotenuse\n• cos θ = x-coordinate on unit circle = adjacent/hypotenuse\n• tan θ = sin θ/cos θ = opposite/adjacent\n• csc θ = 1/sin θ = hypotenuse/opposite\n• sec θ = 1/cos θ = hypotenuse/adjacent\n• cot θ = cos θ/sin θ = adjacent/opposite\n\nAngles can be measured in degrees or radians. To convert: radians = degrees × π/180. Important equivalences: 360° = 2π, 180° = π, 90° = π/2, 60° = π/3, 45° = π/4, 30° = π/6.\n\nYou MUST memorize the exact values at the standard angles:\n• sin(0) = 0, sin(π/6) = 1/2, sin(π/4) = √2/2, sin(π/3) = √3/2, sin(π/2) = 1\n• cos(0) = 1, cos(π/6) = √3/2, cos(π/4) = √2/2, cos(π/3) = 1/2, cos(π/2) = 0\n\nThe mnemonic for which functions are positive in each quadrant: All Students Take Calculus — All (Q1), Sine (Q2), Tangent (Q3), Cosine (Q4).\n\nReference angles: For any angle in Q2, Q3, or Q4, find the acute angle it makes with the x-axis. Evaluate the trig function at that reference angle, then apply the correct sign based on the quadrant.",
                keyPoints: [
                  'Unit circle: (cos θ, sin θ) is the point at angle θ',
                  'Radians = degrees × π/180',
                  'Memorize exact values at 0, π/6, π/4, π/3, π/2',
                  'ASTC: All, Sine, Tangent, Cosine positive in Q1-Q4'
                ],
                tips: ['Draw the unit circle from memory before every trig exam. It takes 2 minutes and prevents silly mistakes.'],
                flashcards: [
                  { id: 'precalc-fc14', front: 'What is sin(5π/6)?', back: 'Reference angle is π/6. In Q2, sine is positive. sin(5π/6) = sin(π/6) = 1/2.' },
                  { id: 'precalc-fc15', front: 'Convert 225° to radians', back: '225 × π/180 = 225π/180 = 5π/4 radians.' }
                ]
              },
              {
                id: 'precalc-ch3-t1-l2',
                title: 'Fundamental Trig Identities',
                duration: '15 min',
                type: 'lesson',
                content: "Trigonometric identities are equations that hold true for all values where both sides are defined. They are essential tools for simplifying expressions and solving equations.\n\nPythagorean identities (derived from x² + y² = 1 on the unit circle):\n• sin²θ + cos²θ = 1 — the most important identity in trigonometry\n• tan²θ + 1 = sec²θ (divide the first identity by cos²θ)\n• 1 + cot²θ = csc²θ (divide the first identity by sin²θ)\n\nReciprocal identities: csc θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ\n\nEven-odd identities:\n• cos(−θ) = cos θ (cosine is EVEN)\n• sin(−θ) = −sin θ (sine is ODD)\n• tan(−θ) = −tan θ (tangent is ODD)\n\nDouble angle formulas:\n• sin(2θ) = 2 sin θ cos θ\n• cos(2θ) = cos²θ − sin²θ = 2cos²θ − 1 = 1 − 2sin²θ\n\nSum and difference formulas:\n• sin(A ± B) = sin A cos B ± cos A sin B\n• cos(A ± B) = cos A cos B ∓ sin A sin B\n\nVerifying identities: Work on one side only (usually the more complicated side) and transform it to match the other. Strategies: (1) Convert everything to sine and cosine, (2) Factor, (3) Use Pythagorean identities, (4) Multiply by a conjugate.",
                keyPoints: [
                  'sin²θ + cos²θ = 1 is the foundation — memorize it cold',
                  'Cosine is even, sine and tangent are odd',
                  'Double angle: sin(2θ) = 2sinθcosθ, cos(2θ) has three forms',
                  'To verify identities: transform one side to match the other'
                ],
                flashcards: [
                  { id: 'precalc-fc16', front: 'Simplify: (1 − cos²θ)/sin θ', back: 'Since sin²θ + cos²θ = 1, we have 1 − cos²θ = sin²θ. So sin²θ/sinθ = sinθ.' },
                  { id: 'precalc-fc17', front: 'Find cos(75°) using sum formula', back: 'cos(75°) = cos(45° + 30°) = cos45°cos30° − sin45°sin30° = (√2/2)(√3/2) − (√2/2)(1/2) = (√6 − √2)/4' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== MAT 271 - Calculus with Analytic Geometry I (alternate) ====================
  {
    id: 'mat271',
    title: 'Mathematical Analysis for Engineers',
    code: 'MAT 271',
    subject: 'math',
    description: 'Advanced calculus with analytic geometry including parametric equations, polar coordinates, and sequences/series',
    chapters: [
      {
        id: 'mat271-ch1',
        number: 1,
        title: 'Sequences and Series',
        duration: '4hr',
        topics: [
          {
            id: 'mat271-ch1-t1',
            number: '1.1',
            title: 'Infinite Sequences',
            lessons: [
              {
                id: 'mat271-ch1-t1-l1',
                title: 'Convergence and Divergence of Sequences',
                duration: '16 min',
                type: 'lesson',
                content: "A sequence {aₙ} is an ordered list of numbers: a₁, a₂, a₃, .... We say the sequence converges to L if the terms get arbitrarily close to L as n increases. Formally, lim(n→∞) aₙ = L.\n\nIf the limit does not exist (the terms oscillate, grow without bound, etc.), the sequence diverges.\n\nKey convergence results you should know:\n• lim(n→∞) 1/nᵖ = 0 for any p > 0\n• lim(n→∞) rⁿ = 0 if |r| < 1; diverges if |r| ≥ 1 (unless r = 1)\n• lim(n→∞) (1 + 1/n)ⁿ = e ≈ 2.71828\n• lim(n→∞) n^(1/n) = 1\n• lim(n→∞) (ln n)/n = 0 (logarithms grow slower than any power)\n\nUseful techniques for evaluating sequence limits:\n1. Divide numerator and denominator by the highest power of n\n2. Apply L'Hôpital's Rule (treat n as a continuous variable x)\n3. Use the Squeeze Theorem: if aₙ ≤ bₙ ≤ cₙ and lim aₙ = lim cₙ = L, then lim bₙ = L\n4. Use the Monotone Convergence Theorem: a bounded, monotonic sequence must converge\n\nExample: Does aₙ = (3n² + 5n)/(7n² − 2n + 1) converge?\nDivide top and bottom by n²: (3 + 5/n)/(7 − 2/n + 1/n²) → 3/7 as n → ∞. Yes, it converges to 3/7.",
                keyPoints: [
                  'A sequence converges if its terms approach a finite limit',
                  '1/nᵖ → 0 for p > 0; rⁿ → 0 for |r| < 1',
                  'Squeeze Theorem: trap the sequence between two converging sequences',
                  'Monotone + bounded ⇒ convergent'
                ],
                flashcards: [
                  { id: 'mat271-fc1', front: 'Does aₙ = (−1)ⁿ/n converge?', back: 'Yes! |aₙ| = 1/n → 0, so by the Squeeze Theorem (−1/n ≤ (−1)ⁿ/n ≤ 1/n), aₙ → 0.' },
                  { id: 'mat271-fc2', front: 'What is lim(n→∞) (1 + 3/n)ⁿ?', back: 'Write as [(1 + 3/n)^(n/3)]³ → e³ ≈ 20.09' }
                ]
              }
            ]
          },
          {
            id: 'mat271-ch1-t2',
            number: '1.2',
            title: 'Infinite Series',
            lessons: [
              {
                id: 'mat271-ch1-t2-l1',
                title: 'Series Convergence Tests',
                duration: '20 min',
                type: 'lesson',
                content: "An infinite series Σaₙ is the sum a₁ + a₂ + a₃ + .... It converges if the sequence of partial sums Sₙ = a₁ + a₂ + ... + aₙ converges.\n\nThe Divergence Test (nth Term Test): If lim(n→∞) aₙ ≠ 0, then Σaₙ diverges. BUT if lim aₙ = 0, you CANNOT conclude convergence — you need another test. (The harmonic series Σ1/n diverges even though 1/n → 0.)\n\nGeometric Series: Σarⁿ (n=0 to ∞) converges to a/(1−r) if |r| < 1, diverges if |r| ≥ 1.\n\np-Series: Σ1/nᵖ converges if p > 1, diverges if p ≤ 1.\n\nComparison Tests:\n• Direct Comparison: If 0 ≤ aₙ ≤ bₙ and Σbₙ converges, then Σaₙ converges. If Σaₙ diverges, so does Σbₙ.\n• Limit Comparison: If lim(aₙ/bₙ) = c > 0 (finite, nonzero), then Σaₙ and Σbₙ both converge or both diverge.\n\nRatio Test: L = lim|aₙ₊₁/aₙ|. If L < 1: converges. If L > 1: diverges. If L = 1: inconclusive. Best for series with factorials or exponentials.\n\nRoot Test: L = lim|aₙ|^(1/n). Same conclusions as Ratio Test.\n\nIntegral Test: If f(x) is positive, continuous, and decreasing for x ≥ 1, and aₙ = f(n), then Σaₙ converges ⟺ ∫₁^∞ f(x)dx converges.\n\nAlternating Series Test: If Σ(−1)ⁿbₙ with bₙ > 0, bₙ decreasing, and lim bₙ = 0, then the series converges.\n\nStrategy: Check divergence test first. Then identify the type (geometric, p-series, alternating). Use Ratio Test for factorials/exponentials, Comparison for algebraic terms.",
                keyPoints: [
                  'Divergence Test: if lim aₙ ≠ 0, series diverges (but lim aₙ = 0 is NOT sufficient for convergence)',
                  'Geometric: converges iff |r| < 1, sum = a/(1−r)',
                  'p-series: converges iff p > 1',
                  'Ratio Test best for factorials/exponentials; Comparison best for algebraic'
                ],
                tips: ['Create a flowchart: (1) Divergence test, (2) Recognize type (geometric/p-series/alternating), (3) Choose appropriate test. This systematic approach prevents confusion on exams.'],
                flashcards: [
                  { id: 'mat271-fc3', front: 'Does Σ(n=1 to ∞) n/(n+1) converge?', back: 'Divergence Test: lim n/(n+1) = 1 ≠ 0. The series DIVERGES.' },
                  { id: 'mat271-fc4', front: 'Find the sum: Σ(n=0 to ∞) (2/3)ⁿ', back: 'Geometric series with a = 1 and r = 2/3. Sum = 1/(1 − 2/3) = 1/(1/3) = 3.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mat271-ch2',
        number: 2,
        title: 'Parametric and Polar Curves',
        duration: '3hr',
        topics: [
          {
            id: 'mat271-ch2-t1',
            number: '2.1',
            title: 'Parametric Equations',
            lessons: [
              {
                id: 'mat271-ch2-t1-l1',
                title: 'Parametric Curves and Calculus',
                duration: '15 min',
                type: 'lesson',
                content: "Parametric equations describe a curve using a parameter t: x = f(t), y = g(t). As t varies, the point (x, y) traces out a curve in the plane. This is more flexible than y = f(x) because parametric curves can loop, cross themselves, and trace vertical lines.\n\nSlope of the tangent line: dy/dx = (dy/dt)/(dx/dt), provided dx/dt ≠ 0.\n\nSecond derivative: d²y/dx² = (d/dt)(dy/dx) / (dx/dt). Note: you differentiate dy/dx with respect to t, then divide by dx/dt.\n\nArc length: L = ∫ₐᵇ √((dx/dt)² + (dy/dt)²) dt\n\nArea under a parametric curve (above x-axis): A = ∫ₐᵇ y(t) · (dx/dt) dt\n\nCommon parametric curves:\n• Circle: x = r cos t, y = r sin t, t ∈ [0, 2π]\n• Ellipse: x = a cos t, y = b sin t\n• Cycloid: x = r(t − sin t), y = r(1 − cos t)\n• Line through (x₀,y₀) with direction (a,b): x = x₀ + at, y = y₀ + bt\n\nTo eliminate the parameter and find a Cartesian equation: solve one equation for t and substitute into the other. For trig parametrizations, use sin²t + cos²t = 1.",
                keyPoints: [
                  'dy/dx = (dy/dt)/(dx/dt) for parametric slope',
                  'Arc length: L = ∫√((dx/dt)² + (dy/dt)²) dt',
                  'Circle: x = r cos t, y = r sin t',
                  'Use sin²t + cos²t = 1 to eliminate parameter in trig parametrizations'
                ],
                flashcards: [
                  { id: 'mat271-fc5', front: 'Find dy/dx for x = t², y = t³ at t = 2', back: 'dx/dt = 2t, dy/dt = 3t². So dy/dx = 3t²/(2t) = 3t/2. At t = 2: dy/dx = 3(2)/2 = 3.' },
                  { id: 'mat271-fc6', front: 'Find the Cartesian equation for x = 3cos t, y = 3sin t', back: 'x² + y² = 9cos²t + 9sin²t = 9(cos²t + sin²t) = 9. It is a circle of radius 3.' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== MAT 251 - Discrete Math for CS (enhanced) ====================
  {
    id: 'mat251',
    title: 'Discrete Mathematics for Computer Science',
    code: 'MAT 251',
    subject: 'math',
    description: 'Logic, proof techniques, sets, counting, graph theory, and number theory for computer science applications',
    chapters: [
      {
        id: 'mat251-ch1',
        number: 1,
        title: 'Logic and Proofs',
        duration: '3hr',
        topics: [
          {
            id: 'mat251-ch1-t1',
            number: '1.1',
            title: 'Propositional Logic',
            lessons: [
              {
                id: 'mat251-ch1-t1-l1',
                title: 'Propositions, Connectives, and Truth Tables',
                duration: '15 min',
                type: 'lesson',
                content: "A proposition is a declarative statement that is either true (T) or false (F), but not both. 'The sky is blue' is a proposition. 'Close the door' is not (it's a command).\n\nLogical connectives combine propositions:\n• Negation (¬p): 'not p' — flips truth value\n• Conjunction (p ∧ q): 'p and q' — true only when BOTH are true\n• Disjunction (p ∨ q): 'p or q' — true when AT LEAST ONE is true (inclusive or)\n• Implication (p → q): 'if p then q' — false ONLY when p is true and q is false\n• Biconditional (p ↔ q): 'p if and only if q' — true when both have the same truth value\n\nThe implication p → q is the most confusing for students. Key insight: p → q is logically equivalent to ¬p ∨ q. The only way 'if p then q' is false is when you have a true hypothesis leading to a false conclusion.\n\nContrapositive: The contrapositive of p → q is ¬q → ¬p. These are ALWAYS logically equivalent. The converse (q → p) and inverse (¬p → ¬q) are NOT equivalent to the original.\n\nA tautology is a compound proposition that is always true regardless of component truth values (e.g., p ∨ ¬p). A contradiction is always false (e.g., p ∧ ¬p). A contingency is sometimes true, sometimes false.\n\nImportant equivalences:\n• De Morgan's Laws: ¬(p ∧ q) ≡ ¬p ∨ ¬q and ¬(p ∨ q) ≡ ¬p ∧ ¬q\n• Double negation: ¬(¬p) ≡ p\n• Distribution: p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r)",
                keyPoints: [
                  'p → q is false only when p is true and q is false',
                  'Contrapositive (¬q → ¬p) is equivalent to p → q; converse is NOT',
                  'De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q; ¬(p ∨ q) ≡ ¬p ∧ ¬q',
                  'Tautology: always true; Contradiction: always false'
                ],
                flashcards: [
                  { id: 'mat251-fc1', front: 'What is the contrapositive of "If it rains, then the ground is wet"?', back: '"If the ground is NOT wet, then it did NOT rain." (¬q → ¬p). This is logically equivalent to the original.' },
                  { id: 'mat251-fc2', front: 'Is p → q true when p is false and q is true?', back: 'Yes! p → q is false ONLY when p is true and q is false. F → T = T.' }
                ]
              },
              {
                id: 'mat251-ch1-t1-l2',
                title: 'Proof Techniques',
                duration: '18 min',
                type: 'lesson',
                content: "In mathematics and CS, we need rigorous proofs. Here are the essential techniques:\n\nDirect Proof: To prove p → q, assume p is true and logically deduce that q must be true.\nExample: Prove 'if n is even, then n² is even.' Assume n is even, so n = 2k for some integer k. Then n² = (2k)² = 4k² = 2(2k²), which is even. ∎\n\nProof by Contrapositive: To prove p → q, prove ¬q → ¬p instead.\nExample: Prove 'if n² is odd, then n is odd.' Contrapositive: 'if n is even, then n² is even' (which we just proved above). ∎\n\nProof by Contradiction: To prove a statement P, assume ¬P and derive a contradiction.\nExample: Prove √2 is irrational. Assume √2 = a/b in lowest terms. Then 2 = a²/b², so a² = 2b². This means a² is even, so a is even. Write a = 2c. Then 4c² = 2b², so b² = 2c², meaning b is even. But then a/b is NOT in lowest terms — contradiction! ∎\n\nProof by Mathematical Induction: To prove P(n) for all n ≥ n₀:\n1. Base case: Show P(n₀) is true\n2. Inductive step: Assume P(k) is true (inductive hypothesis), prove P(k+1)\nThis is like dominos: if the first falls and each one knocks down the next, they all fall.\n\nExample: Prove 1 + 2 + ... + n = n(n+1)/2 for all n ≥ 1.\nBase: n=1: 1 = 1(2)/2 = 1. ✓\nStep: Assume 1 + 2 + ... + k = k(k+1)/2. Then 1 + 2 + ... + k + (k+1) = k(k+1)/2 + (k+1) = (k+1)(k/2 + 1) = (k+1)(k+2)/2. ✓ ∎",
                keyPoints: [
                  'Direct proof: assume hypothesis, derive conclusion',
                  'Contrapositive: prove ¬q → ¬p instead of p → q',
                  'Contradiction: assume negation, derive a logical impossibility',
                  'Induction: base case + inductive step proves for all n ≥ n₀'
                ],
                tips: ['On exams, clearly state which proof technique you are using. This helps the grader follow your logic and gives you partial credit even if you make a small error.']
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== PHY 131 - University Physics I (enhanced) ====================
  {
    id: 'phy131',
    title: 'University Physics I: Mechanics',
    code: 'PHY 131',
    subject: 'physics',
    description: 'Newtonian mechanics: kinematics, forces, energy, momentum, rotational dynamics, oscillations, and waves',
    chapters: [
      {
        id: 'phy131-ch1',
        number: 1,
        title: 'Kinematics: Describing Motion',
        duration: '3hr',
        topics: [
          {
            id: 'phy131-ch1-t1',
            number: '1.1',
            title: 'Motion in One Dimension',
            lessons: [
              {
                id: 'phy131-ch1-t1-l1',
                title: 'Position, Velocity, and Acceleration',
                duration: '16 min',
                type: 'lesson',
                content: "Kinematics is the study of motion without considering its causes (forces come later in dynamics). We start with one-dimensional motion along a straight line.\n\nPosition x(t) tells where an object is at time t. Displacement Δx = x_final − x_initial is the change in position (a vector—it has direction). Distance is the total path length traveled (always positive).\n\nAverage velocity: v_avg = Δx/Δt (displacement over time). Instantaneous velocity: v = dx/dt (the derivative of position). Velocity is a vector—negative means moving in the negative direction.\n\nSpeed is the magnitude of velocity: |v|. Average speed = total distance / total time.\n\nAverage acceleration: a_avg = Δv/Δt. Instantaneous acceleration: a = dv/dt = d²x/dt².\n\nFor constant acceleration, we have the kinematic equations (MUST memorize):\n1. v = v₀ + at\n2. x = x₀ + v₀t + ½at²\n3. v² = v₀² + 2a(x − x₀)\n4. x = x₀ + ½(v₀ + v)t\n\nFree fall is constant acceleration with a = −g = −9.80 m/s² (taking upward as positive). At the highest point of a projectile's path, v = 0 but a = −g (acceleration is NEVER zero during free fall).\n\nProblem-solving strategy:\n1. Draw a diagram with coordinate system\n2. List knowns and unknowns\n3. Choose the kinematic equation that connects your knowns to the unknown\n4. Solve algebraically, then plug in numbers\n5. Check units and reasonableness",
                keyPoints: [
                  'v = dx/dt; a = dv/dt = d²x/dt²',
                  'Four kinematic equations (constant acceleration only)',
                  'Free fall: a = −9.80 m/s² (upward positive convention)',
                  'At highest point: v = 0 but a ≠ 0'
                ],
                tips: ['Always define your positive direction before starting a problem. Most errors come from sign mistakes.'],
                flashcards: [
                  { id: 'phy131-fc1', front: 'A ball is thrown straight up at 20 m/s. How high does it go?', back: 'Use v² = v₀² + 2a(Δx). At max height v = 0: 0 = 20² + 2(−9.8)(Δx). Δx = 400/19.6 ≈ 20.4 m.' },
                  { id: 'phy131-fc2', front: 'What is the difference between velocity and speed?', back: 'Velocity is a vector (has magnitude and direction). Speed is the magnitude of velocity (always non-negative).' }
                ],
                practiceQuestions: [
                  {
                    id: 'phy131-pq1',
                    question: 'A car accelerates from rest at 3 m/s² for 5 seconds. How far does it travel?',
                    options: ['37.5 m', '15 m', '75 m', '7.5 m'],
                    correctAnswer: 0,
                    explanation: 'x = x₀ + v₀t + ½at² = 0 + 0 + ½(3)(5²) = ½(3)(25) = 37.5 m',
                    difficulty: 'easy'
                  }
                ]
              }
            ]
          },
          {
            id: 'phy131-ch1-t2',
            number: '1.2',
            title: 'Motion in Two Dimensions',
            lessons: [
              {
                id: 'phy131-ch1-t2-l1',
                title: 'Projectile Motion',
                duration: '18 min',
                type: 'lesson',
                content: "Projectile motion is a combination of two independent motions: constant velocity horizontally and free fall vertically. This independence principle is the key insight.\n\nSetup (launching from origin at angle θ with initial speed v₀):\n• Horizontal: x = (v₀ cos θ)t, vₓ = v₀ cos θ (constant)\n• Vertical: y = (v₀ sin θ)t − ½gt², vy = v₀ sin θ − gt\n\nImportant results:\n• Time of flight (returning to same height): T = 2v₀ sin θ / g\n• Maximum height: H = v₀² sin²θ / (2g)\n• Range (horizontal distance): R = v₀² sin(2θ) / g\n• Maximum range occurs at θ = 45° (on level ground)\n• Complementary angles (e.g., 30° and 60°) give the same range\n\nAt the top of the trajectory:\n• vy = 0 (vertical velocity is zero)\n• vₓ = v₀ cos θ (horizontal velocity is unchanged)\n• Speed ≠ 0 (the object is still moving horizontally)\n• Acceleration = g downward (gravity never turns off)\n\nCommon mistakes:\n• Setting a = 0 at the top — WRONG. Acceleration is always g downward.\n• Forgetting that horizontal and vertical motions are independent\n• Using the wrong angle when the launch is not from ground level\n\nFor problems where the projectile lands at a different height than it was launched, you cannot use the range formula. Instead, use the kinematic equations directly with the appropriate Δy.",
                keyPoints: [
                  'Horizontal: constant velocity; Vertical: constant acceleration (−g)',
                  'Range R = v₀² sin(2θ)/g; maximum at θ = 45°',
                  'At the top: vy = 0 but speed ≠ 0 and acceleration = g',
                  'Complementary angles give equal range on level ground'
                ],
                flashcards: [
                  { id: 'phy131-fc3', front: 'A ball is launched at 30° with speed 50 m/s. What is the range?', back: 'R = v₀²sin(2θ)/g = 50²sin(60°)/9.8 = 2500(0.866)/9.8 ≈ 220.9 m.' },
                  { id: 'phy131-fc4', front: 'Why do 30° and 60° give the same range?', back: 'Because sin(2·30°) = sin(60°) = sin(120°) = sin(2·60°). Complementary angles produce equal values of sin(2θ).' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy131-ch2',
        number: 2,
        title: 'Forces and Newton\'s Laws',
        duration: '4hr',
        topics: [
          {
            id: 'phy131-ch2-t1',
            number: '2.1',
            title: 'Newton\'s Laws of Motion',
            lessons: [
              {
                id: 'phy131-ch2-t1-l1',
                title: 'The Three Laws and Free Body Diagrams',
                duration: '20 min',
                type: 'lesson',
                content: "Newton's Three Laws of Motion are the foundation of classical mechanics.\n\nFirst Law (Law of Inertia): An object at rest stays at rest, and an object in motion continues with constant velocity, unless acted upon by a net external force. This defines inertial reference frames — frames where the first law holds (not accelerating).\n\nSecond Law: ΣF = ma. The net force on an object equals its mass times its acceleration. This is a VECTOR equation, so it applies independently in each direction:\n• ΣFₓ = maₓ\n• ΣFy = may\n\nThird Law: For every action, there is an equal and opposite reaction. If object A pushes on object B with force F, then B pushes on A with force −F. These forces act on DIFFERENT objects.\n\nFree Body Diagrams (FBDs) are ESSENTIAL. To draw one:\n1. Isolate the object of interest\n2. Draw the object as a dot or simple shape\n3. Draw ALL forces acting ON that object (not forces it exerts on others)\n4. Label each force with its type and magnitude/direction\n\nCommon forces:\n• Weight: W = mg, always points straight down\n• Normal force: N, perpendicular to the contact surface\n• Friction: f, parallel to the surface, opposes motion/tendency to move\n  - Static friction: fₛ ≤ μₛN (adjusts up to maximum)\n  - Kinetic friction: fₖ = μₖN (constant while sliding)\n• Tension: T, along the rope/string, pulls toward the rope\n• Spring force: F = −kx (Hooke's Law)\n\nFor inclined plane problems, tilt your coordinate system so x is along the incline and y is perpendicular. Then:\n• Component of weight along incline: mg sin θ\n• Component of weight into surface: mg cos θ\n• Normal force: N = mg cos θ (for no vertical acceleration off the surface)",
                keyPoints: [
                  'ΣF = ma is a vector equation: apply separately in x and y',
                  'Third law pairs act on DIFFERENT objects',
                  'Static friction: fₛ ≤ μₛN; Kinetic friction: fₖ = μₖN',
                  'On inclines: weight components are mg sinθ (along) and mg cosθ (perpendicular)'
                ],
                tips: ['Never skip the FBD. Even experts draw them. Identify all forces before writing equations. Most errors come from missing a force or putting a force on the wrong object.'],
                flashcards: [
                  { id: 'phy131-fc5', front: 'A 10 kg block sits on a 30° incline with μₛ = 0.5. Does it slide?', back: 'Force down incline: mg sin30° = 10(9.8)(0.5) = 49 N. Max static friction: μₛ·mg cos30° = 0.5(10)(9.8)(0.866) = 42.4 N. Since 49 > 42.4, yes it slides.' },
                  { id: 'phy131-fc6', front: 'Why does a heavier object NOT fall faster than a lighter one (in vacuum)?', back: 'From F = ma: mg = ma, so a = g for all objects. Mass cancels! The greater gravitational force on the heavier object is exactly compensated by its greater inertia.' }
                ]
              }
            ]
          },
          {
            id: 'phy131-ch2-t2',
            number: '2.2',
            title: 'Work and Energy',
            lessons: [
              {
                id: 'phy131-ch2-t2-l1',
                title: 'Work-Energy Theorem and Conservation of Energy',
                duration: '18 min',
                type: 'lesson',
                content: "Energy methods provide powerful alternatives to Newton's second law, especially when you don't need to know acceleration or when the path is complicated.\n\nWork done by a constant force: W = F·d·cos θ, where θ is the angle between the force and displacement vectors. Units: Joules (J = N·m).\n\nKinetic energy: KE = ½mv². This is the energy of motion.\n\nWork-Energy Theorem: The net work done on an object equals its change in kinetic energy: W_net = ΔKE = ½mv² − ½mv₀².\n\nPotential energy (stored energy due to position or configuration):\n• Gravitational PE: U_g = mgh (near Earth's surface, h measured from reference point)\n• Elastic PE: U_spring = ½kx² (x = displacement from equilibrium)\n\nConservation of Mechanical Energy: When only conservative forces (gravity, springs) do work: KE₁ + PE₁ = KE₂ + PE₂. This is incredibly powerful — you don't need to know the path, just the initial and final states!\n\nWhen non-conservative forces (friction, air resistance) are present:\nKE₁ + PE₁ + W_nc = KE₂ + PE₂\nwhere W_nc is the work done by non-conservative forces (usually negative for friction).\n\nPower: P = W/t = F·v. Units: Watts (W = J/s). 1 horsepower ≈ 746 W.\n\nEnergy is a scalar — no directions to worry about. This makes energy methods simpler than force methods for many problems, especially roller coasters, pendulums, and objects sliding down curved surfaces.",
                keyPoints: [
                  'W = Fd cos θ; KE = ½mv²',
                  'W_net = ΔKE (Work-Energy Theorem)',
                  'Conservation: KE₁ + PE₁ = KE₂ + PE₂ (conservative forces only)',
                  'With friction: KE₁ + PE₁ + W_nc = KE₂ + PE₂'
                ],
                flashcards: [
                  { id: 'phy131-fc7', front: 'A 2 kg ball is dropped from 10 m. What is its speed just before hitting the ground?', back: 'Energy conservation: mgh = ½mv². v = √(2gh) = √(2·9.8·10) = √196 = 14 m/s. Mass cancels!' },
                  { id: 'phy131-fc8', front: 'A force of 50 N pushes an object 3 m at 60° to the direction of motion. What work is done?', back: 'W = Fd cosθ = 50(3)cos60° = 150(0.5) = 75 J.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy131-ch3',
        number: 3,
        title: 'Momentum and Collisions',
        duration: '2hr',
        topics: [
          {
            id: 'phy131-ch3-t1',
            number: '3.1',
            title: 'Linear Momentum',
            lessons: [
              {
                id: 'phy131-ch3-t1-l1',
                title: 'Impulse-Momentum Theorem and Conservation',
                duration: '16 min',
                type: 'lesson',
                content: "Linear momentum is defined as p = mv (a vector). It represents the 'quantity of motion' of an object.\n\nImpulse: J = FΔt = Δp. The impulse-momentum theorem states that the impulse delivered to an object equals its change in momentum. This explains why airbags work — by increasing the collision time Δt, the force F is reduced for the same Δp.\n\nConservation of Momentum: In a system with no external forces, total momentum is conserved: Σp_before = Σp_after. This applies to ALL collisions.\n\nTypes of collisions:\n1. Perfectly elastic: Both momentum AND kinetic energy are conserved. Objects bounce off each other. Examples: billiard balls, atomic collisions.\n   - For 1D elastic collision: v₁' = ((m₁−m₂)/(m₁+m₂))v₁ + (2m₂/(m₁+m₂))v₂\n\n2. Perfectly inelastic: Objects stick together after collision. Momentum is conserved but kinetic energy is NOT (some converts to heat, sound, deformation).\n   - m₁v₁ + m₂v₂ = (m₁ + m₂)v_final\n   - Maximum KE loss occurs in perfectly inelastic collisions.\n\n3. Inelastic: Objects separate but KE is not conserved. Most real collisions fall here.\n\n2D collisions: Apply conservation of momentum independently in x and y directions:\n• Σpₓ_before = Σpₓ_after\n• Σpy_before = Σpy_after",
                keyPoints: [
                  'p = mv; J = FΔt = Δp',
                  'Momentum is ALWAYS conserved in collisions (no external forces)',
                  'Elastic: KE conserved; Inelastic: KE not conserved; Perfectly inelastic: objects stick',
                  'In 2D, conserve momentum in x and y separately'
                ],
                flashcards: [
                  { id: 'phy131-fc9', front: 'A 1000 kg car at 20 m/s hits a stationary 1500 kg truck and they stick together. Find the final velocity.', back: '1000(20) + 1500(0) = (1000+1500)v_f. v_f = 20000/2500 = 8 m/s.' },
                  { id: 'phy131-fc10', front: 'Why do airbags reduce injury in car crashes?', back: 'By increasing the collision time Δt, the average force F = Δp/Δt is reduced. Same momentum change, but distributed over a longer time.' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== CHM 114 - General Chemistry for Engineers ====================
  {
    id: 'chm114',
    title: 'General Chemistry for Engineers',
    code: 'CHM 114',
    subject: 'chemistry',
    description: 'Atomic structure, bonding, stoichiometry, thermochemistry, and states of matter for engineering students',
    chapters: [
      {
        id: 'chm114-ch1',
        number: 1,
        title: 'Atomic Structure and Periodicity',
        duration: '3hr',
        topics: [
          {
            id: 'chm114-ch1-t1',
            number: '1.1',
            title: 'Atomic Structure and Electron Configuration',
            lessons: [
              {
                id: 'chm114-ch1-t1-l1',
                title: 'Quantum Numbers and Orbital Filling',
                duration: '18 min',
                type: 'lesson',
                content: "Every electron in an atom is described by four quantum numbers:\n\n1. Principal quantum number (n): n = 1, 2, 3, ... Determines the energy level and size of the orbital. Higher n = higher energy = farther from nucleus.\n\n2. Angular momentum quantum number (ℓ): ℓ = 0, 1, 2, ..., n−1. Determines orbital shape.\n   • ℓ = 0 → s orbital (spherical)\n   • ℓ = 1 → p orbital (dumbbell)\n   • ℓ = 2 → d orbital (cloverleaf)\n   • ℓ = 3 → f orbital (complex)\n\n3. Magnetic quantum number (mℓ): mℓ = −ℓ, ..., 0, ..., +ℓ. Determines orbital orientation. For p orbitals (ℓ=1): mℓ = −1, 0, +1 → three p orbitals (px, py, pz).\n\n4. Spin quantum number (ms): ms = +½ or −½. Two electrons per orbital with opposite spins.\n\nFilling rules:\n• Aufbau Principle: Fill lowest energy orbitals first. Order: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, ...\n• Pauli Exclusion Principle: No two electrons can have all four quantum numbers identical. Maximum 2 electrons per orbital.\n• Hund's Rule: For orbitals of equal energy (degenerate), fill each with one electron before pairing. All unpaired electrons have the same spin.\n\nElectron configurations:\n• Oxygen (Z=8): 1s² 2s² 2p⁴\n• Iron (Z=26): [Ar] 3d⁶ 4s² (or 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²)\n\nExceptions: Chromium is [Ar] 3d⁵ 4s¹ (not 3d⁴ 4s²) and Copper is [Ar] 3d¹⁰ 4s¹ (not 3d⁹ 4s²). Half-filled and fully filled d subshells have extra stability.\n\nValence electrons are in the outermost shell and determine chemical properties. Elements in the same group have the same valence electron configuration, which is why they behave similarly.",
                keyPoints: [
                  'Four quantum numbers: n (size), ℓ (shape), mℓ (orientation), ms (spin)',
                  'Aufbau: fill lowest energy first; Pauli: max 2 per orbital; Hund: one in each before pairing',
                  'Cr and Cu are exceptions: prefer half-filled or fully filled d subshells',
                  'Valence electrons determine chemical behavior'
                ],
                flashcards: [
                  { id: 'chm114-fc1', front: 'Write the electron configuration of Sulfur (Z=16)', back: '1s² 2s² 2p⁶ 3s² 3p⁴, or [Ne] 3s² 3p⁴. Sulfur has 6 valence electrons.' },
                  { id: 'chm114-fc2', front: 'Why is Cr [Ar]3d⁵4s¹ instead of [Ar]3d⁴4s²?', back: 'A half-filled d subshell (3d⁵) has extra stability due to exchange energy. One electron is promoted from 4s to 3d to achieve this favorable configuration.' }
                ]
              }
            ]
          },
          {
            id: 'chm114-ch1-t2',
            number: '1.2',
            title: 'Periodic Trends',
            lessons: [
              {
                id: 'chm114-ch1-t2-l1',
                title: 'Understanding Periodic Trends',
                duration: '15 min',
                type: 'lesson',
                content: "The periodic table's power lies in its predictive patterns. Understanding WHY trends exist (not just memorizing them) is key.\n\nAtomic Radius:\n• Increases DOWN a group (more electron shells = larger)\n• Decreases LEFT to RIGHT across a period (more protons pull electrons closer; same shell)\n• Cations are smaller than parent atoms (fewer electrons, same nuclear charge)\n• Anions are larger than parent atoms (more electrons, same nuclear charge)\n\nIonization Energy (IE) — energy to remove an electron:\n• Increases LEFT to RIGHT (stronger nuclear pull)\n• Decreases DOWN a group (electron farther from nucleus, easier to remove)\n• Exceptions: IE of N > O (half-filled 2p is stable); IE of Be > B (2s² is stable)\n\nElectronegativity (EN) — ability to attract electrons in a bond:\n• Increases LEFT to RIGHT and UP a group\n• Fluorine is the most electronegative element (EN = 4.0)\n• Noble gases generally not assigned EN values\n• Large EN difference between bonded atoms → ionic bond; small difference → covalent\n\nElectron Affinity (EA) — energy released when gaining an electron:\n• Generally becomes more negative (more favorable) going RIGHT across a period\n• Halogens have the most negative EA values\n\nAll trends are driven by two competing factors:\n1. Effective nuclear charge (Z_eff): increases across a period as protons are added\n2. Electron shielding: inner electrons shield outer electrons from nuclear charge\n\nAcross a period, Z_eff wins → smaller atoms, higher IE, higher EN.\nDown a group, shielding/size wins → larger atoms, lower IE, lower EN.",
                keyPoints: [
                  'Atomic radius: ↑ down group, ← across period',
                  'IE and EN: ↑ across period, ↑ up group',
                  'All trends driven by effective nuclear charge vs. electron shielding',
                  'Large ΔEN → ionic; small ΔEN → covalent'
                ],
                flashcards: [
                  { id: 'chm114-fc3', front: 'Rank these by atomic radius: Na, Mg, K', back: 'K > Na > Mg. K is below Na (larger), and Mg is right of Na in same period (smaller).' },
                  { id: 'chm114-fc4', front: 'Which has higher ionization energy: N or O?', back: 'Nitrogen. N has a half-filled 2p subshell (2p³) which is extra stable, making it harder to remove an electron than from O (2p⁴).' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'chm114-ch2',
        number: 2,
        title: 'Chemical Bonding',
        duration: '3hr',
        topics: [
          {
            id: 'chm114-ch2-t1',
            number: '2.1',
            title: 'Lewis Structures and VSEPR',
            lessons: [
              {
                id: 'chm114-ch2-t1-l1',
                title: 'Drawing Lewis Structures and Predicting Geometry',
                duration: '20 min',
                type: 'lesson',
                content: "Lewis structures show the arrangement of valence electrons in molecules. Here's the systematic method:\n\n1. Count total valence electrons. Add 1 for each negative charge, subtract 1 for each positive charge.\n2. Draw the skeleton structure (least electronegative atom is usually central; H is always terminal)\n3. Place bonding pairs (one between each bonded pair of atoms)\n4. Distribute remaining electrons as lone pairs on terminal atoms first, then central atom\n5. If the central atom lacks an octet, form double or triple bonds by moving lone pairs from terminal atoms\n\nFormal charge = (valence electrons) − (lone pair electrons) − (½ bonding electrons). The best Lewis structure minimizes formal charges.\n\nResonance occurs when multiple valid Lewis structures exist for the same molecule (e.g., O₃, NO₃⁻). The true structure is a blend of all resonance forms.\n\nVSEPR (Valence Shell Electron Pair Repulsion) predicts molecular geometry by minimizing electron pair repulsion around the central atom.\n\nElectron pair geometries (steric number = bonding pairs + lone pairs):\n• 2 pairs → Linear (180°)\n• 3 pairs → Trigonal planar (120°)\n• 4 pairs → Tetrahedral (109.5°)\n• 5 pairs → Trigonal bipyramidal (90°/120°)\n• 6 pairs → Octahedral (90°)\n\nMolecular geometry considers only atom positions (not lone pairs):\n• 4 bonds, 0 lone pairs → Tetrahedral (CH₄)\n• 3 bonds, 1 lone pair → Trigonal pyramidal (NH₃, ~107°)\n• 2 bonds, 2 lone pairs → Bent (H₂O, ~104.5°)\n• Lone pairs compress bond angles because they occupy more space\n\nPolarity: A molecule is polar if (1) it has polar bonds AND (2) the geometry does not cancel the dipoles. CO₂ is nonpolar (linear, dipoles cancel). H₂O is polar (bent, dipoles don't cancel).",
                keyPoints: [
                  'Lewis structure steps: count electrons → skeleton → lone pairs → check octets',
                  'Formal charge = valence − lone pair − ½(bonding)',
                  'VSEPR: electron pairs repel → geometry minimizes repulsion',
                  'Molecular polarity requires polar bonds AND asymmetric geometry'
                ],
                tips: ['For VSEPR, determine steric number first (bonding + lone pairs on central atom). This immediately tells you the electron geometry. Then remove lone pairs mentally to get molecular geometry.'],
                flashcards: [
                  { id: 'chm114-fc5', front: 'What is the molecular geometry of SF₄?', back: 'S has 6 valence e⁻, F has 7 each: total 34 e⁻. Steric number = 5 (4 bonds + 1 lone pair). Electron geometry: trigonal bipyramidal. Molecular geometry: see-saw (or distorted tetrahedron).' },
                  { id: 'chm114-fc6', front: 'Is BF₃ polar or nonpolar?', back: 'Nonpolar. Although B-F bonds are polar, the trigonal planar geometry (120° between bonds) causes the dipoles to cancel symmetrically.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'chm114-ch3',
        number: 3,
        title: 'Stoichiometry and Reactions',
        duration: '2hr',
        topics: [
          {
            id: 'chm114-ch3-t1',
            number: '3.1',
            title: 'Mole Concept and Stoichiometry',
            lessons: [
              {
                id: 'chm114-ch3-t1-l1',
                title: 'The Mole and Stoichiometric Calculations',
                duration: '16 min',
                type: 'lesson',
                content: "The mole is chemistry's counting unit. 1 mole = 6.022 × 10²³ particles (Avogadro's number). Just as a dozen = 12, a mole = 6.022 × 10²³.\n\nMolar mass (M) is the mass of one mole of a substance in g/mol. For elements, it equals the atomic mass from the periodic table. For compounds, add up the atomic masses: M(H₂O) = 2(1.008) + 16.00 = 18.02 g/mol.\n\nConversion chain: grams ↔ moles ↔ particles\n• moles = grams / molar mass\n• particles = moles × 6.022 × 10²³\n\nStoichiometry uses balanced equations to relate amounts of reactants and products. The coefficients give MOLE ratios.\n\nExample: 2H₂ + O₂ → 2H₂O\nThis says 2 mol H₂ reacts with 1 mol O₂ to produce 2 mol H₂O.\n\nStoichiometric calculation steps:\n1. Balance the equation\n2. Convert given quantity to moles (if not already in moles)\n3. Use mole ratio from balanced equation\n4. Convert to desired unit\n\nLimiting reagent: The reactant that runs out first, determining the maximum amount of product. To find it, calculate how much product each reactant can produce — the one producing LESS product is the limiting reagent.\n\nPercent yield = (actual yield / theoretical yield) × 100%. Actual yield is always ≤ theoretical yield due to side reactions, incomplete reactions, and losses during transfer.\n\nSolution stoichiometry: Molarity (M) = moles of solute / liters of solution. For dilution: M₁V₁ = M₂V₂.",
                keyPoints: [
                  '1 mol = 6.022 × 10²³ particles',
                  'Balanced equation coefficients give mole ratios',
                  'Limiting reagent: the reactant that produces the least product',
                  'Percent yield = (actual/theoretical) × 100%'
                ],
                flashcards: [
                  { id: 'chm114-fc7', front: 'How many moles of H₂O are produced from 5 mol H₂ with excess O₂? (2H₂ + O₂ → 2H₂O)', back: 'Mole ratio H₂:H₂O = 2:2 = 1:1. So 5 mol H₂ produces 5 mol H₂O.' },
                  { id: 'chm114-fc8', front: 'What mass of CO₂ is produced from burning 12 g of C? (C + O₂ → CO₂)', back: 'Moles C = 12/12.01 ≈ 1.0 mol. Ratio 1:1, so 1.0 mol CO₂. Mass = 1.0 × 44.01 = 44.0 g CO₂.' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== PHY 252 - Modern Physics ====================
  {
    id: 'phy252',
    title: 'University Physics III: Modern Physics',
    code: 'PHY 252',
    subject: 'physics',
    description: 'Special relativity, quantum mechanics, atomic physics, nuclear physics, and particle physics',
    chapters: [
      {
        id: 'phy252-ch1',
        number: 1,
        title: 'Special Relativity',
        duration: '3hr',
        topics: [
          {
            id: 'phy252-ch1-t1',
            number: '1.1',
            title: 'Einstein\'s Postulates and Consequences',
            lessons: [
              {
                id: 'phy252-ch1-t1-l1',
                title: 'Time Dilation and Length Contraction',
                duration: '18 min',
                type: 'lesson',
                content: "Einstein's special relativity is built on two simple postulates with extraordinary consequences:\n\n1. The laws of physics are the same in all inertial reference frames\n2. The speed of light in vacuum (c = 3.0 × 10⁸ m/s) is the same for all observers\n\nThese postulates lead to effects that become significant when speeds approach c:\n\nTime dilation: Moving clocks run slow.\nΔt = γΔt₀, where γ = 1/√(1 − v²/c²) is the Lorentz factor and Δt₀ is the proper time (time measured in the rest frame of the clock).\n\nLength contraction: Moving objects are shorter along the direction of motion.\nL = L₀/γ, where L₀ is the proper length (measured in the object's rest frame).\n\nRelativistic momentum: p = γmv. As v → c, momentum → ∞, which is why massive objects cannot reach the speed of light.\n\nRelativistic energy:\n• Total energy: E = γmc²\n• Rest energy: E₀ = mc² (Einstein's famous equation)\n• Kinetic energy: KE = (γ − 1)mc²\n• Energy-momentum relation: E² = (pc)² + (mc²)²\n• For photons (m = 0): E = pc\n\nThe Lorentz factor γ is always ≥ 1. At everyday speeds, γ ≈ 1 and relativistic effects are negligible. At v = 0.87c, γ = 2 (clocks tick half as fast, lengths halved).\n\nSimultaneity is relative: events that are simultaneous in one frame may not be simultaneous in another. This is not an illusion — it reflects the fundamental nature of spacetime.",
                keyPoints: [
                  'γ = 1/√(1 − v²/c²); always ≥ 1',
                  'Time dilation: Δt = γΔt₀ (moving clocks run slow)',
                  'Length contraction: L = L₀/γ (moving objects shorter)',
                  'E = mc² relates mass and energy; E² = (pc)² + (mc²)²'
                ],
                flashcards: [
                  { id: 'phy252-fc1', front: 'A spaceship travels at 0.8c. What is the Lorentz factor γ?', back: 'γ = 1/√(1 − 0.64) = 1/√0.36 = 1/0.6 ≈ 1.667' },
                  { id: 'phy252-fc2', front: 'A muon has a rest-frame lifetime of 2.2 μs and moves at 0.995c. What lifetime do we measure?', back: 'γ = 1/√(1−0.990025) ≈ 10. Measured lifetime = γ(2.2 μs) = 22 μs.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy252-ch2',
        number: 2,
        title: 'Quantum Mechanics Foundations',
        duration: '3hr',
        topics: [
          {
            id: 'phy252-ch2-t1',
            number: '2.1',
            title: 'Wave-Particle Duality',
            lessons: [
              {
                id: 'phy252-ch2-t1-l1',
                title: 'Photons, de Broglie Waves, and Uncertainty',
                duration: '20 min',
                type: 'lesson',
                content: "Classical physics failed to explain several phenomena at the atomic scale. Quantum mechanics emerged from these failures.\n\nBlackbody Radiation: Planck proposed that energy is quantized: E = nhf, where h = 6.626 × 10⁻³⁴ J·s (Planck's constant), f is frequency, and n is a positive integer. This resolved the 'ultraviolet catastrophe.'\n\nPhotoelectric Effect: Einstein proposed that light consists of photons, each carrying energy E = hf. Key observations:\n• Below threshold frequency f₀, no electrons are ejected regardless of intensity\n• Maximum KE of electrons: KE_max = hf − φ, where φ is the work function\n• Increasing intensity increases number of electrons, not their energy\n\nde Broglie Hypothesis: All matter has wave properties. The wavelength of a particle with momentum p is: λ = h/p = h/(mv). For macroscopic objects, λ is incredibly tiny (undetectable). For electrons, λ ~ 10⁻¹⁰ m (comparable to atomic spacing), which is why electron diffraction is observable.\n\nHeisenberg Uncertainty Principle: You cannot simultaneously know both the position and momentum of a particle with arbitrary precision:\nΔxΔp ≥ ℏ/2, where ℏ = h/(2π) ≈ 1.055 × 10⁻³⁴ J·s\n\nThis is NOT about measurement limitations — it reflects a fundamental property of nature. A particle simply does not have a definite position and momentum simultaneously.\n\nThe energy-time uncertainty relation: ΔEΔt ≥ ℏ/2. This allows temporary violation of energy conservation for very short times (virtual particles).\n\nThese concepts form the foundation of quantum mechanics, which is essential for understanding semiconductors, lasers, nuclear energy, and modern computing.",
                keyPoints: [
                  'Planck: E = hf; energy is quantized',
                  'Photoelectric effect: KE_max = hf − φ; proves light is particles',
                  'de Broglie: λ = h/p; all matter has wave properties',
                  'Uncertainty: ΔxΔp ≥ ℏ/2; fundamental limit, not measurement error'
                ],
                flashcards: [
                  { id: 'phy252-fc3', front: 'What is the de Broglie wavelength of an electron moving at 10⁶ m/s?', back: 'λ = h/(mv) = 6.626×10⁻³⁴/(9.109×10⁻³¹ × 10⁶) = 7.27 × 10⁻¹⁰ m ≈ 0.727 nm' },
                  { id: 'phy252-fc4', front: 'Light of wavelength 400 nm hits a metal with work function 2.0 eV. What is the max KE of ejected electrons?', back: 'E = hc/λ = (6.626×10⁻³⁴)(3×10⁸)/(400×10⁻⁹) = 4.97×10⁻¹⁹ J = 3.1 eV. KE_max = 3.1 − 2.0 = 1.1 eV.' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== BIO 281 - Molecular & Cellular Biology ====================
  {
    id: 'bio281',
    title: 'Molecular and Cellular Biology',
    code: 'BIO 281',
    subject: 'biology',
    description: 'Cell biology, molecular genetics, gene expression, cell signaling, and biotechnology',
    chapters: [
      {
        id: 'bio281-ch1',
        number: 1,
        title: 'Cell Biology Fundamentals',
        duration: '3hr',
        topics: [
          {
            id: 'bio281-ch1-t1',
            number: '1.1',
            title: 'Cell Membrane and Transport',
            lessons: [
              {
                id: 'bio281-ch1-t1-l1',
                title: 'Membrane Structure and Transport Mechanisms',
                duration: '18 min',
                type: 'lesson',
                content: "The cell membrane is a phospholipid bilayer — a dynamic, fluid structure that separates the cell's interior from the external environment.\n\nThe Fluid Mosaic Model describes the membrane as a sea of phospholipids with embedded proteins:\n• Phospholipids: amphipathic molecules with hydrophilic heads and hydrophobic tails. They spontaneously form bilayers in water.\n• Integral proteins: span the membrane (transmembrane proteins). Functions include channels, carriers, and receptors.\n• Peripheral proteins: attached to the membrane surface. Often involved in signaling and structural support.\n• Cholesterol: maintains membrane fluidity — prevents solidifying at low temps and excessive fluidity at high temps.\n\nTransport across the membrane:\n\nPassive transport (no energy required, moves DOWN concentration gradient):\n• Simple diffusion: small, nonpolar molecules (O₂, CO₂, N₂) pass directly through the lipid bilayer\n• Facilitated diffusion: polar/charged molecules use channel or carrier proteins (e.g., glucose transporter GLUT1, aquaporins for water)\n• Osmosis: diffusion of water across a selectively permeable membrane, from low solute to high solute concentration\n\nActive transport (requires ATP, moves AGAINST concentration gradient):\n• Primary active transport: directly uses ATP. Example: Na⁺/K⁺ ATPase pumps 3 Na⁺ out and 2 K⁺ in per ATP hydrolyzed, maintaining the electrochemical gradient essential for nerve impulses.\n• Secondary active transport (cotransport): uses the gradient established by primary active transport. Example: Na⁺/glucose symporter in intestinal cells.\n\nBulk transport:\n• Endocytosis: cell engulfs material (phagocytosis for solids, pinocytosis for liquids, receptor-mediated for specific molecules)\n• Exocytosis: vesicles fuse with membrane to release contents\n\nTonicity:\n• Isotonic: cell normal\n• Hypotonic: water enters cell (animal cell lyses; plant cell becomes turgid — normal state)\n• Hypertonic: water leaves cell (crenation in animal cells; plasmolysis in plant cells)",
                keyPoints: [
                  'Fluid Mosaic Model: phospholipid bilayer with embedded proteins',
                  'Passive transport: diffusion, facilitated diffusion, osmosis (no ATP)',
                  'Active transport: Na⁺/K⁺ ATPase (3 Na⁺ out, 2 K⁺ in per ATP)',
                  'Tonicity: isotonic (normal), hypotonic (swells), hypertonic (shrinks)'
                ],
                flashcards: [
                  { id: 'bio281-fc1', front: 'What happens to a red blood cell in a hypotonic solution?', back: 'Water enters the cell by osmosis (moving from low solute to high solute concentration). The cell swells and may lyse (burst) because animal cells lack a cell wall.' },
                  { id: 'bio281-fc2', front: 'How does the Na⁺/K⁺ ATPase maintain the resting membrane potential?', back: 'It pumps 3 Na⁺ out and 2 K⁺ in per ATP, creating a net negative charge inside the cell. This electrochemical gradient is essential for nerve impulse transmission and secondary active transport.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'bio281-ch2',
        number: 2,
        title: 'Molecular Genetics',
        duration: '3hr',
        topics: [
          {
            id: 'bio281-ch2-t1',
            number: '2.1',
            title: 'DNA Replication and Gene Expression',
            lessons: [
              {
                id: 'bio281-ch2-t1-l1',
                title: 'From DNA to Protein: The Central Dogma',
                duration: '20 min',
                type: 'lesson',
                content: "The Central Dogma of molecular biology: DNA → RNA → Protein. Information flows from DNA through RNA to protein (with some exceptions like reverse transcription in retroviruses).\n\nDNA Replication (DNA → DNA):\n• Semiconservative: each new DNA molecule has one old strand and one new strand\n• Helicase unwinds the double helix\n• Primase synthesizes RNA primers\n• DNA Polymerase III synthesizes new DNA in the 5' → 3' direction\n  - Leading strand: synthesized continuously\n  - Lagging strand: synthesized in Okazaki fragments\n• DNA Polymerase I replaces RNA primers with DNA\n• DNA Ligase joins Okazaki fragments\n• High fidelity: error rate ~1 per 10⁹ bases (proofreading + mismatch repair)\n\nTranscription (DNA → mRNA):\n• RNA Polymerase reads the template strand 3' → 5' and synthesizes mRNA 5' → 3'\n• In eukaryotes, mRNA is processed: 5' cap added, poly-A tail added, introns spliced out\n• Promoter regions (e.g., TATA box) signal where transcription begins\n\nTranslation (mRNA → Protein):\n• Occurs on ribosomes\n• mRNA codons (3-nucleotide sequences) specify amino acids\n• tRNA carries amino acids; anticodon pairs with mRNA codon\n• Start codon: AUG (methionine)\n• Stop codons: UAA, UAG, UGA (no amino acid; release factors bind)\n• Three phases: Initiation (ribosome assembles), Elongation (amino acids added), Termination (stop codon reached)\n\nThe genetic code is:\n• Universal (nearly all organisms use the same code)\n• Degenerate (multiple codons can specify the same amino acid)\n• Non-overlapping and read in a fixed reading frame",
                keyPoints: [
                  'Central Dogma: DNA → RNA → Protein',
                  'DNA replication is semiconservative; Pol III synthesizes 5\' → 3\'',
                  'mRNA processing in eukaryotes: 5\' cap, poly-A tail, intron splicing',
                  'Genetic code: universal, degenerate, AUG = start, UAA/UAG/UGA = stop'
                ],
                tips: ['Remember: RNA polymerase reads template 3\'→5\' but builds mRNA 5\'→3\'. The mRNA sequence matches the coding (sense) strand, except U replaces T.'],
                flashcards: [
                  { id: 'bio281-fc3', front: 'Why is DNA replication called semiconservative?', back: 'Each daughter DNA molecule contains one original (parental) strand and one newly synthesized strand. This was proven by the Meselson-Stahl experiment using ¹⁵N-labeled DNA.' },
                  { id: 'bio281-fc4', front: 'What is the difference between introns and exons?', back: 'Exons are expressed (code for protein). Introns are intervening sequences that are spliced out during mRNA processing. Remember: "Exons are Expressed, Introns are In the trash."' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== MAT 300 - Mathematical Structures (Number Theory) ====================
  {
    id: 'mat300',
    title: 'Mathematical Structures',
    code: 'MAT 300',
    subject: 'math',
    description: 'Introduction to abstract mathematics including set theory, number theory, relations, and algebraic structures',
    chapters: [
      {
        id: 'mat300-ch1',
        number: 1,
        title: 'Number Theory',
        duration: '3hr',
        topics: [
          {
            id: 'mat300-ch1-t1',
            number: '1.1',
            title: 'Divisibility and Primes',
            lessons: [
              {
                id: 'mat300-ch1-t1-l1',
                title: 'Divisibility, GCD, and the Euclidean Algorithm',
                duration: '16 min',
                type: 'lesson',
                content: "We say a divides b (written a | b) if b = ak for some integer k. For example, 3 | 12 because 12 = 3(4). Note that a | 0 for every nonzero a, because 0 = a(0).\n\nThe Division Algorithm: For any integers a and d (d > 0), there exist unique integers q (quotient) and r (remainder) such that a = dq + r, where 0 ≤ r < d. This is NOT an algorithm in the CS sense — it's a theorem guaranteeing existence and uniqueness.\n\nThe Greatest Common Divisor gcd(a, b) is the largest positive integer that divides both a and b. If gcd(a, b) = 1, we say a and b are coprime (relatively prime).\n\nThe Euclidean Algorithm efficiently computes gcd(a, b):\n• gcd(a, b) = gcd(b, a mod b), repeating until the remainder is 0\n• Example: gcd(252, 105) = gcd(105, 42) = gcd(42, 21) = gcd(21, 0) = 21\n\nBézout's Identity: For any integers a, b, there exist integers x, y such that ax + by = gcd(a, b). The Extended Euclidean Algorithm finds x and y. This is fundamental in cryptography (RSA algorithm).\n\nPrime numbers: A prime p > 1 has exactly two positive divisors: 1 and p. The Fundamental Theorem of Arithmetic states that every integer > 1 has a unique prime factorization (up to order).\n\nEuclid's Theorem: There are infinitely many primes. Proof by contradiction: assume finitely many primes p₁, ..., pₙ. Consider N = p₁p₂...pₙ + 1. N is not divisible by any pᵢ (remainder 1), so N is either prime or has a prime factor not in our list. Contradiction! ∎",
                keyPoints: [
                  'a | b means b = ak for some integer k',
                  'Euclidean Algorithm: gcd(a,b) = gcd(b, a mod b) until remainder = 0',
                  'Bézout: ax + by = gcd(a,b) for some integers x, y',
                  'Fundamental Theorem of Arithmetic: unique prime factorization'
                ],
                flashcards: [
                  { id: 'mat300-fc1', front: 'Compute gcd(84, 36) using the Euclidean Algorithm', back: 'gcd(84,36) = gcd(36, 84 mod 36) = gcd(36, 12) = gcd(12, 0) = 12.' },
                  { id: 'mat300-fc2', front: 'Why is Bézout\'s Identity important for cryptography?', back: 'It guarantees that modular inverses exist when gcd(a,m) = 1: if ax + my = 1, then ax ≡ 1 (mod m), so x is the inverse of a modulo m. This is essential for RSA encryption.' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== CHM 235 - Organic Chemistry II ====================
  {
    id: 'orgchem2',
    title: 'Organic Chemistry II',
    code: 'CHM 235',
    subject: 'chemistry',
    description: 'Reactions of aromatic compounds, carbonyl chemistry, carbohydrates, amino acids, and spectroscopy',
    chapters: [
      {
        id: 'orgchem2-ch1',
        number: 1,
        title: 'Aromatic Chemistry',
        duration: '3hr',
        topics: [
          {
            id: 'orgchem2-ch1-t1',
            number: '1.1',
            title: 'Electrophilic Aromatic Substitution',
            lessons: [
              {
                id: 'orgchem2-ch1-t1-l1',
                title: 'EAS Mechanism and Directing Effects',
                duration: '20 min',
                type: 'lesson',
                content: "Benzene's remarkable stability comes from aromaticity — the delocalization of 6 π electrons across the ring (satisfying Hückel's rule: 4n + 2 π electrons, n = 1). This stability means benzene prefers substitution reactions (which preserve aromaticity) over addition reactions.\n\nElectrophilic Aromatic Substitution (EAS) general mechanism:\n1. Generation of the electrophile (E⁺)\n2. Electrophilic attack: E⁺ attacks the π system, forming a carbocation intermediate (arenium ion/sigma complex). The ring loses aromaticity temporarily.\n3. Deprotonation: a base removes H⁺, restoring aromaticity. This is the driving force.\n\nMajor EAS reactions:\n• Halogenation: C₆H₆ + X₂ → C₆H₅X + HX (catalyst: FeX₃ or AlX₃)\n• Nitration: C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O (catalyst: H₂SO₄; electrophile: NO₂⁺)\n• Friedel-Crafts Alkylation: C₆H₆ + RCl → C₆H₅R + HCl (catalyst: AlCl₃)\n• Friedel-Crafts Acylation: C₆H₆ + RCOCl → C₆H₅COR + HCl (catalyst: AlCl₃)\n• Sulfonation: C₆H₆ + SO₃ → C₆H₅SO₃H (catalyst: H₂SO₄; reversible)\n\nDirecting effects of substituents:\n• Ortho/para directors: electron-donating groups (EDGs) like −OH, −NH₂, −OR, −R, −NHCOR. They activate the ring (make it more reactive).\n• Meta directors: electron-withdrawing groups (EWGs) like −NO₂, −CN, −COR, −COOH, −SO₃H. They deactivate the ring.\n• Exception: Halogens are ortho/para directors but ring deactivators (they donate by resonance but withdraw by induction).\n\nThe key to predicting products: draw the resonance structures of the sigma complex for ortho, meta, and para attack. The position where the positive charge is stabilized by the substituent is favored.",
                keyPoints: [
                  'EAS preserves aromaticity: substitution, not addition',
                  'Mechanism: electrophile generation → attack (σ complex) → deprotonation',
                  'EDGs → ortho/para directors (activate); EWGs → meta directors (deactivate)',
                  'Halogens: exception — o/p directors but deactivators'
                ],
                tips: ['For multi-substituent problems, let the stronger activating group determine regiochemistry. If groups conflict, the more activating group wins.'],
                flashcards: [
                  { id: 'orgchem2-fc1', front: 'Predict the major product of nitration of toluene (methylbenzene)', back: 'The methyl group is an ortho/para director and activator. Major products are ortho-nitrotoluene and para-nitrotoluene (para usually preferred due to less steric hindrance).' },
                  { id: 'orgchem2-fc2', front: 'Why can\'t you do Friedel-Crafts on nitrobenzene?', back: 'The −NO₂ group is a strong deactivator. It makes the ring so electron-poor that the electrophile cannot attack. Friedel-Crafts reactions do not work on rings with strong EWGs.' }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
