import { Course } from '@/types/course';

export const extraCourses: Course[] = [
  // ==================== MAT 243 - Discrete Math ====================
  {
    id: 'discrete-math',
    title: 'Discrete Mathematical Structures',
    code: 'MAT 243',
    subject: 'math',
    description: 'Logic, sets, relations, functions, combinatorics, graph theory, and proof techniques for computer science',
    chapters: [
      {
        id: 'dm-ch1', number: 1, title: 'Logic and Proofs', duration: '3hr',
        topics: [
          {
            id: 'dm-ch1-t1', number: '1.1', title: 'Propositional Logic',
            lessons: [
              {
                id: 'dm-ch1-t1-l1', title: 'Propositions and Logical Connectives', duration: '15 min', type: 'lesson' as const,
                content: "A proposition is a declarative statement that is either true or false, but not both. For example, '2 + 3 = 5' is a proposition (true). However, 'x + 1 = 3' is NOT a proposition because its truth value depends on x.\n\nLogical connectives combine propositions:\n• Negation (¬p): reverses truth value\n• Conjunction (p ∧ q): true only when both are true\n• Disjunction (p ∨ q): true when at least one is true\n• Implication (p → q): false ONLY when p is true and q is false\n• Biconditional (p ↔ q): true when both have same truth value\n\nThe implication is the trickiest: p → q is TRUE when p is false (vacuous truth). Truth tables systematically list all possible truth values — with n propositions, you have 2^n rows.\n\nDe Morgan's Laws: ¬(p ∧ q) ≡ (¬p ∨ ¬q) and ¬(p ∨ q) ≡ (¬p ∧ ¬q)\nContrapositive: p → q ≡ ¬q → ¬p\nImplication conversion: p → q ≡ ¬p ∨ q",
                keyPoints: ['p → q is false ONLY when p is true and q is false', 'Truth tables have 2^n rows for n variables', 'De Morgan: negate and flip the connective', 'Contrapositive ≡ original implication'],
                tips: ['Most common exam mistake: thinking p → q is false when p is false. A false hypothesis makes the implication vacuously true!'],
                flashcards: [
                  { id: 'dm-fc1', front: 'When is p → q false?', back: 'Only when p is TRUE and q is FALSE.' },
                  { id: 'dm-fc2', front: 'What is the contrapositive of p → q?', back: '¬q → ¬p. It is logically equivalent to the original.' },
                ]
              }
            ]
          },
          {
            id: 'dm-ch1-t2', number: '1.2', title: 'Proof Techniques',
            lessons: [
              {
                id: 'dm-ch1-t2-l1', title: 'Direct Proofs, Contradiction, and Induction', duration: '18 min', type: 'lesson' as const,
                content: "Direct proof: Assume p, derive q. Example: If n is odd, then n² is odd. Proof: n = 2k+1, so n² = 4k²+4k+1 = 2(2k²+2k)+1, which is odd. ∎\n\nProof by contradiction: Assume ¬(what you want to prove), derive a contradiction. Classic: √2 is irrational.\n\nProof by contrapositive: To prove p → q, prove ¬q → ¬p instead.\n\nMathematical induction:\n1. Base case: Prove P(1) is true\n2. Inductive step: Assume P(k) true, prove P(k+1)\nThis proves P(n) for all positive integers n.\n\nStrong induction: Assume P(1), P(2), ..., P(k) all true, prove P(k+1). Useful when P(k+1) depends on multiple earlier cases.",
                keyPoints: ['Direct: assume hypothesis, derive conclusion', 'Contradiction: assume negation, find impossibility', 'Induction: base case + inductive step', 'Strong induction: assume ALL prior cases'],
                flashcards: [
                  { id: 'dm-fc3', front: 'What are the two steps of mathematical induction?', back: '1) Base case: prove P(1). 2) Inductive step: assume P(k), prove P(k+1).' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'dm-ch2', number: 2, title: 'Combinatorics and Graph Theory', duration: '3hr',
        topics: [
          {
            id: 'dm-ch2-t1', number: '2.1', title: 'Counting Principles',
            lessons: [
              {
                id: 'dm-ch2-t1-l1', title: 'Permutations, Combinations, and Pigeonhole', duration: '16 min', type: 'lesson' as const,
                content: "Permutations (order matters): P(n,r) = n!/(n-r)!\nCombinations (order doesn't matter): C(n,r) = n!/(r!(n-r)!)\n\nKey distinction: 'Select a committee of 3 from 10' → C(10,3) = 120. 'Arrange 3 from 10 in a line' → P(10,3) = 720.\n\nBinomial Theorem: (x+y)^n = Σ C(n,k) x^(n-k) y^k\n\nPigeonhole Principle: n items in m containers, n > m → at least one container has ≥2 items. Generalized: at least ⌈n/m⌉ items.\n\nInclusion-Exclusion: |A ∪ B| = |A| + |B| - |A ∩ B|. For three sets: |A ∪ B ∪ C| = |A| + |B| + |C| - |A∩B| - |A∩C| - |B∩C| + |A∩B∩C|.",
                keyPoints: ['P(n,r) order matters; C(n,r) order doesn\'t', 'Pigeonhole: n items, m boxes → ⌈n/m⌉ in one box', 'Inclusion-exclusion for union counting'],
                flashcards: [
                  { id: 'dm-fc4', front: 'What is C(10,3)?', back: '10!/(3!·7!) = 120' },
                  { id: 'dm-fc5', front: 'State the Pigeonhole Principle', back: 'If n items are placed in m containers and n > m, at least one container has more than one item.' }
                ]
              }
            ]
          },
          {
            id: 'dm-ch2-t2', number: '2.2', title: 'Graph Theory',
            lessons: [
              {
                id: 'dm-ch2-t2-l1', title: 'Graphs, Trees, and Euler/Hamilton Paths', duration: '15 min', type: 'lesson' as const,
                content: "A graph G = (V, E) has vertices V and edges E. Handshaking Lemma: sum of degrees = 2|E|.\n\nComplete graph K_n has n(n-1)/2 edges. Tree: connected + acyclic, n vertices → n-1 edges.\n\nEuler circuit: visits every EDGE once. Exists iff all vertices have even degree.\nEuler path: exists iff exactly 0 or 2 vertices have odd degree.\nHamilton path: visits every VERTEX once. No simple condition (NP-complete).\n\nBipartite: vertices split in two sets, edges only between sets. A graph is bipartite iff it has no odd-length cycles.\n\nGraph coloring: minimum colors to color vertices so no adjacent vertices share a color = chromatic number χ(G). For planar graphs: χ ≤ 4 (four color theorem).",
                keyPoints: ['Handshaking: sum of degrees = 2|E|', 'Euler circuit ↔ all even degrees', 'Tree: n vertices → n-1 edges', 'Bipartite ↔ no odd cycles'],
                flashcards: [
                  { id: 'dm-fc6', front: 'How many edges in K_6?', back: '6(6-1)/2 = 15 edges' },
                  { id: 'dm-fc7', front: 'When does an Euler circuit exist?', back: 'When the graph is connected and EVERY vertex has even degree.' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== CSE 205 - OOP ====================
  {
    id: 'oop',
    title: 'Object-Oriented Programming and Data Structures',
    code: 'CSE 205',
    subject: 'cse',
    description: 'OOP design, inheritance, polymorphism, linked lists, stacks, queues, and basic sorting in Java',
    chapters: [
      {
        id: 'oop-ch1', number: 1, title: 'Object-Oriented Fundamentals', duration: '3hr',
        topics: [
          {
            id: 'oop-ch1-t1', number: '1.1', title: 'Classes, Inheritance, and Polymorphism',
            lessons: [
              {
                id: 'oop-ch1-t1-l1', title: 'Encapsulation, Inheritance, and Polymorphism', duration: '18 min', type: 'lesson' as const,
                content: "Encapsulation: Bundle data (private fields) and methods (public interface) together. Use getters/setters to protect data.\n\nInheritance: Subclass extends superclass, inheriting fields and methods. 'is-a' relationship. Use @Override for method overriding.\n\nPolymorphism: A superclass reference can hold a subclass object. The method called depends on the RUNTIME type:\nAnimal a = new Dog(); a.speak(); // calls Dog's speak()\n\nAbstract classes: cannot be instantiated, can have abstract methods (no body). Interfaces: define contracts, a class can implement multiple.\n\nAccess modifiers: public (everywhere), private (class only), protected (package + subclasses), default (package only).",
                keyPoints: ['Encapsulation: private fields + public methods', 'Polymorphism: superclass ref, subclass object', 'Java: single inheritance, multiple interfaces', 'Abstract classes can\'t be instantiated'],
                flashcards: [
                  { id: 'oop-fc1', front: 'What is polymorphism?', back: 'A superclass reference holding a subclass object, with the correct overridden method called at runtime.' },
                  { id: 'oop-fc2', front: 'Can a Java class extend multiple classes?', back: 'No. Java supports single inheritance. But it can implement multiple interfaces.' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'oop-ch2', number: 2, title: 'Data Structures', duration: '4hr',
        topics: [
          {
            id: 'oop-ch2-t1', number: '2.1', title: 'Linked Lists, Stacks, and Queues',
            lessons: [
              {
                id: 'oop-ch2-t1-l1', title: 'Linked Lists and Linear Data Structures', duration: '16 min', type: 'lesson' as const,
                content: "Singly Linked List: nodes with data + next pointer. Insert at head O(1), access by index O(n), no contiguous memory needed.\n\nDoubly Linked List: nodes with prev + data + next. O(1) insert/delete at both ends with head/tail pointers.\n\nStack (LIFO): push, pop, peek — all O(1). Used for: function calls, undo, DFS, balanced parentheses.\n\nQueue (FIFO): enqueue, dequeue, peek — all O(1). Used for: BFS, scheduling, buffers.\n\nPriority Queue: dequeue returns highest priority element. Implemented with a heap. O(log n) insert and delete-min.\n\nLinked List vs Array: LL has O(1) insert/delete at known position but O(n) random access. Array has O(1) random access but O(n) insert/delete in middle.",
                keyPoints: ['Singly LL: forward only, O(1) insert at head', 'Stack: LIFO for DFS; Queue: FIFO for BFS', 'All operations O(1) for stacks and queues', 'Priority queue uses heap: O(log n) operations'],
                flashcards: [
                  { id: 'oop-fc3', front: 'What is the time to access kth element in a linked list?', back: 'O(n) — must traverse from head. No random access like arrays.' },
                  { id: 'oop-fc4', front: 'Push 1,2,3 onto stack, pop twice. What returns?', back: 'First pop: 3, second pop: 2. LIFO: last in (3) is first out.' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== EEE 202 - Circuits I ====================
  {
    id: 'circuits1',
    title: 'Circuits I',
    code: 'EEE 202',
    subject: 'eee',
    description: 'DC circuit analysis: Ohm\'s law, Kirchhoff\'s laws, nodal/mesh analysis, Thevenin/Norton equivalents',
    chapters: [
      {
        id: 'circ-ch1', number: 1, title: 'DC Circuit Fundamentals', duration: '3hr',
        topics: [
          {
            id: 'circ-ch1-t1', number: '1.1', title: 'Ohm\'s Law and Kirchhoff\'s Laws',
            lessons: [
              {
                id: 'circ-ch1-t1-l1', title: 'V=IR, KCL, KVL, and Circuit Analysis', duration: '18 min', type: 'lesson' as const,
                content: "Ohm's Law: V = IR. Power: P = VI = I²R = V²/R.\n\nSeries: R_total = R₁ + R₂ + ... Same current, voltage divides. Voltage divider: V₂ = V_s × R₂/(R₁+R₂).\n\nParallel: 1/R_total = 1/R₁ + 1/R₂ + ... Same voltage, current divides. For two: R = R₁R₂/(R₁+R₂). Current divider: I₂ = I_total × R₁/(R₁+R₂).\n\nKCL: Sum of currents at a node = 0 (current in = current out).\nKVL: Sum of voltages around a loop = 0 (rises = drops).\n\nNodal analysis: Choose ground node, write KCL at each node, express currents via Ohm's law.\nMesh analysis: Assign mesh currents, write KVL for each mesh.\n\nThevenin: V_th (open-circuit voltage) in series with R_th. Norton: I_N (short-circuit current) in parallel with R_N. V_th = I_N × R_th.\n\nMax power transfer: R_load = R_th → P_max = V_th²/(4R_th).",
                keyPoints: ['V = IR, P = VI', 'KCL: node currents sum to 0', 'KVL: loop voltages sum to 0', 'Max power when R_load = R_th'],
                tips: ['Voltage divider is the most-used formula in circuits. Know when it applies: series connection with NO other loads.'],
                flashcards: [
                  { id: 'circ-fc1', front: 'How do you find R_th?', back: 'Turn off all independent sources (V→short, I→open), find equivalent resistance from the terminals.' },
                  { id: 'circ-fc2', front: 'Two 10Ω resistors in parallel?', back: 'R = 10×10/(10+10) = 5Ω' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== MAE 213 - Thermodynamics ====================
  {
    id: 'thermo',
    title: 'Engineering Thermodynamics',
    code: 'MAE 213',
    subject: 'mae',
    description: 'First and second laws, properties of pure substances, entropy, power and refrigeration cycles',
    chapters: [
      {
        id: 'thermo-ch1', number: 1, title: 'Laws of Thermodynamics', duration: '4hr',
        topics: [
          {
            id: 'thermo-ch1-t1', number: '1.1', title: 'First Law and Second Law',
            lessons: [
              {
                id: 'thermo-ch1-t1-l1', title: 'Energy Conservation and Entropy', duration: '20 min', type: 'lesson' as const,
                content: "System types: Closed (fixed mass), Open/control volume (mass crosses boundary), Isolated (nothing crosses).\n\nState postulate: 2 independent intensive properties fix the state of a simple compressible system.\n\nFirst Law (closed system): Q - W = ΔU. First Law (open, steady-state): Q̇ - Ẇ = ṁ[(h₂-h₁) + (V₂²-V₁²)/2 + g(z₂-z₁)]. Enthalpy: h = u + Pv.\n\nSecond Law: ΔS_universe ≥ 0 always. Kelvin-Planck: no engine converts ALL heat to work. Clausius: heat can't flow cold→hot without work input.\n\nCarnot efficiency: η = 1 - T_C/T_H (temperatures in Kelvin). This is the MAX possible efficiency.\n\nEntropy: dS = δQ_rev/T. Isentropic = reversible + adiabatic.\n\nCarnot COP_ref = T_C/(T_H-T_C). COP_HP = T_H/(T_H-T_C).\n\nIdeal gas isentropic: T₁v₁^(γ-1) = T₂v₂^(γ-1), where γ = c_p/c_v.",
                keyPoints: ['Q - W = ΔU (First Law, closed)', 'η_Carnot = 1 - T_C/T_H', 'ΔS_universe ≥ 0 always', 'Isentropic = reversible + adiabatic'],
                tips: ['Always use KELVIN for Carnot efficiency calculations. Using Celsius is the #1 exam mistake in thermodynamics.'],
                flashcards: [
                  { id: 'thermo-fc1', front: 'What is Carnot efficiency?', back: 'η = 1 - T_C/T_H (Kelvin). Maximum efficiency for any engine between T_H and T_C.' },
                  { id: 'thermo-fc2', front: 'What is enthalpy?', back: 'h = u + Pv. Internal energy plus pressure-volume product. Key property for open systems.' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== CHM 116 - Gen Chem II ====================
  {
    id: 'genchem2',
    title: 'General Chemistry for Engineers II',
    code: 'CHM 116',
    subject: 'chemistry',
    description: 'Chemical equilibrium, acids/bases, thermodynamics, electrochemistry, and kinetics',
    chapters: [
      {
        id: 'gc2-ch1', number: 1, title: 'Equilibrium and Acid-Base Chemistry', duration: '4hr',
        topics: [
          {
            id: 'gc2-ch1-t1', number: '1.1', title: 'Equilibrium and Le Chatelier',
            lessons: [
              {
                id: 'gc2-ch1-t1-l1', title: 'Equilibrium Constants, Q vs K, and Buffers', duration: '18 min', type: 'lesson' as const,
                content: "Equilibrium: forward rate = reverse rate. K = [products]^coeff / [reactants]^coeff. Pure solids and liquids are EXCLUDED.\n\nK_p = K_c(RT)^Δn where Δn = gas product moles - gas reactant moles.\n\nReaction quotient Q: same formula as K but at current (non-eq) concentrations. Q < K → shifts right. Q > K → shifts left.\n\nLe Chatelier's: System shifts to counteract disturbance. Add reactant → shifts right. Increase pressure → shifts toward fewer gas moles. Temperature: endothermic shifts right when heated.\n\nCatalyst does NOT change K — only speeds up reaching equilibrium.\n\nAcid-Base: pH = -log[H⁺]. Strong acids/bases dissociate completely. Weak acid Ka = [H⁺][A⁻]/[HA].\n\nICE tables for weak acid calculations. 5% approximation: if x << C, Ka ≈ x²/C.\n\nHenderson-Hasselbalch: pH = pKa + log([A⁻]/[HA]). Buffer most effective at pH = pKa ± 1.",
                keyPoints: ['K excludes pure solids/liquids', 'Q < K → right; Q > K → left', 'Catalyst doesn\'t change K', 'Henderson-Hasselbalch: pH = pKa + log([A⁻]/[HA])'],
                tips: ['Most common exam mistake: including solids or liquids in K. They are ALWAYS excluded (activity = 1).'],
                flashcards: [
                  { id: 'gc2-fc1', front: 'How does temperature affect K for an exothermic reaction?', back: 'K decreases. Heating shifts equilibrium LEFT for exothermic reactions.' },
                  { id: 'gc2-fc2', front: 'What is the Henderson-Hasselbalch equation?', back: 'pH = pKa + log([A⁻]/[HA]). Used for buffer pH calculations.' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== PHY 115 - Physics Lab ====================
  {
    id: 'physics-lab',
    title: 'University Physics Laboratory',
    code: 'PHY 115',
    subject: 'physics',
    description: 'Experimental methods, measurement uncertainty, error propagation, and data analysis',
    chapters: [
      {
        id: 'plab-ch1', number: 1, title: 'Measurement and Error Analysis', duration: '2hr',
        topics: [
          {
            id: 'plab-ch1-t1', number: '1.1', title: 'Uncertainty and Error Propagation',
            lessons: [
              {
                id: 'plab-ch1-t1-l1', title: 'Systematic vs Random Errors and Propagation Rules', duration: '15 min', type: 'lesson' as const,
                content: "Systematic errors: consistent bias (e.g., miscalibrated instrument). NOT reduced by more measurements. Fix by improving setup.\n\nRandom errors: scatter around true value. Reduced by averaging: standard error = σ/√n.\n\nPrecision: measurements close to each other. Accuracy: close to true value. Can be precise but inaccurate!\n\nError propagation:\n• Addition/subtraction: δz = √(δx² + δy²)\n• Multiplication/division: δz/|z| = √((δx/|x|)² + (δy/|y|)²)\n• Powers z = x^n: δz/|z| = |n|·δx/|x|\n• General f(x,y): δz = √((∂f/∂x·δx)² + (∂f/∂y·δy)²)\n\nAlways report: value ± uncertainty with correct units and significant figures matching the uncertainty.",
                keyPoints: ['Systematic: fixed bias, fix setup', 'Random: scatter, reduce by averaging', 'Add/sub: add absolute uncertainties in quadrature', 'Mult/div: add relative uncertainties in quadrature'],
                flashcards: [
                  { id: 'plab-fc1', front: 'Precision vs accuracy?', back: 'Precision: repeated measurements close together (low random error). Accuracy: close to true value (low systematic error).' }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
