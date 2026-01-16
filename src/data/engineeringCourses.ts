import { Course } from '@/types/course';

// MAE and IEE courses for engineering students
export const engineeringCourses: Course[] = [
  // ==================== MAE 213 - Engineering Statics ====================
  {
    id: 'mae213',
    title: 'Engineering Statics',
    code: 'MAE 213',
    subject: 'mae',
    description: 'Forces, moments, equilibrium of particles and rigid bodies, friction, centroids, moments of inertia',
    chapters: [
      {
        id: 'mae213-ch1',
        number: 1,
        title: 'Force Systems',
        duration: '4hr',
        topics: [
          {
            id: 'mae213-ch1-t1',
            number: '1.1',
            title: 'Force Vectors',
            lessons: [
              {
                id: 'mae213-ch1-t1-l1',
                title: 'Introduction to Force Vectors',
                duration: '18 min',
                type: 'lesson',
                content: "Statics deals with bodies at rest or moving at constant velocity. The key concept is equilibrium - when the net force and net moment on a body are zero.\n\n**FORCE AS A VECTOR**\nForce has both magnitude and direction, making it a vector quantity. We represent forces in component form:\n\nF = Fxî + Fyĵ + Fzk̂\n\nwhere î, ĵ, k̂ are unit vectors along x, y, z axes.\n\n**MAGNITUDE AND DIRECTION**\nMagnitude: |F| = √(Fx² + Fy² + Fz²)\n\nDirection cosines:\ncos α = Fx/|F|, cos β = Fy/|F|, cos γ = Fz/|F|\n\nwhere α, β, γ are angles with x, y, z axes.\n\n**UNIT VECTORS**\nA unit vector û has magnitude 1 and points in the desired direction:\nû = F/|F|\n\nTo express a force along a given direction:\nF = |F| · û\n\n**2D PROBLEMS**\nIn 2D, a force at angle θ from the positive x-axis:\nFx = F cos θ\nFy = F sin θ\n\n**RESULTANT FORCE**\nThe resultant of multiple forces is their vector sum:\nR = ΣF = F₁ + F₂ + ... + Fₙ\n\nAdd components separately:\nRx = ΣFx, Ry = ΣFy, Rz = ΣFz",
                keyPoints: [
                  'Force is a vector: F = Fxî + Fyĵ + Fzk̂',
                  'Magnitude |F| = √(Fx² + Fy² + Fz²)',
                  'Unit vector û = F/|F|',
                  'Resultant R = ΣF (vector sum)'
                ],
                tips: ['Always draw a free body diagram before solving any statics problem.'],
                video: {
                  url: 'https://www.youtube.com/watch?v=LWjQPCU9R0A',
                  embedType: 'youtube',
                  description: 'Engineering Statics - Force Vectors'
                },
                visualExamples: [
                  {
                    title: 'Force Vector Components',
                    mainFormula: 'F = Fx î + Fy ĵ',
                    formulaBoxes: [
                      { formula: 'Fx = F cos θ', description: 'Horizontal component', highlight: true },
                      { formula: 'Fy = F sin θ', description: 'Vertical component', highlight: true },
                      { formula: '|F| = √(Fx² + Fy²)', description: 'Magnitude from components', highlight: false }
                    ],
                    annotations: [
                      { text: 'θ is measured from the positive x-axis', position: 'left', arrow: true }
                    ],
                    explanation: 'Breaking forces into components simplifies vector addition to scalar addition.'
                  }
                ],
                flashcards: [
                  { id: 'mae-fc1', front: 'What is the condition for equilibrium?', back: 'ΣF = 0 (net force is zero) and ΣM = 0 (net moment is zero). The body is either at rest or moving at constant velocity.', hint: 'Newton\'s first law' },
                  { id: 'mae-fc2', front: 'How do you find the resultant of multiple forces?', back: 'Vector addition: R = F₁ + F₂ + ... Add x-components together, y-components together, then find magnitude and direction of the resultant.', hint: 'Add components separately' }
                ]
              },
              {
                id: 'mae213-ch1-t1-l2',
                title: 'Moments and Couples',
                duration: '20 min',
                type: 'lesson',
                content: "A moment is the tendency of a force to rotate a body about a point or axis. Also called torque.\n\n**MOMENT ABOUT A POINT**\nM = r × F\n\nwhere r is the position vector from the point to the line of action of the force.\n\nMagnitude: |M| = r F sin θ = F d\n\nwhere d is the perpendicular distance from the point to the line of action (moment arm).\n\n**RIGHT-HAND RULE**\nCurl fingers from r toward F; thumb points in direction of M.\n- Counterclockwise moments are positive (out of page)\n- Clockwise moments are negative (into page)\n\n**VARIGNON'S THEOREM**\nThe moment of a force equals the sum of moments of its components:\nM = r × F = r × (Fx + Fy) = r × Fx + r × Fy\n\nThis simplifies calculations by using rectangular components.\n\n**COUPLE**\nA couple consists of two parallel forces, equal in magnitude but opposite in direction, separated by a distance d.\n\nCouple moment: M = F × d\n\nA couple produces pure rotation - no translation. The couple moment is the same about any point (it's a free vector).\n\n**REPLACING FORCE WITH FORCE-COUPLE SYSTEM**\nA force F at point A can be moved to point B by adding a couple equal to M = r × F, where r is from B to A.",
                keyPoints: [
                  'Moment M = r × F = Fd (moment arm × force)',
                  'Right-hand rule determines moment direction',
                  'Varignon: moment of resultant = sum of component moments',
                  'Couple = two equal, opposite forces; produces pure rotation'
                ],
                visualExamples: [
                  {
                    title: 'Moment Calculation',
                    mainFormula: 'M = F × d',
                    formulaBoxes: [
                      { formula: 'M = r × F (cross product)', description: '3D moment calculation', highlight: false },
                      { formula: 'M = Fd (scalar)', description: 'd = perpendicular distance', highlight: true },
                      { formula: 'Mcouple = Fd', description: 'Couple moment, same about any point', highlight: true }
                    ],
                    explanation: 'The moment arm d is the shortest distance from the pivot to the force\'s line of action.'
                  }
                ]
              }
            ]
          },
          {
            id: 'mae213-ch1-t2',
            number: '1.2',
            title: 'Equilibrium of Rigid Bodies',
            lessons: [
              {
                id: 'mae213-ch1-t2-l1',
                title: 'Free Body Diagrams and Equilibrium Equations',
                duration: '22 min',
                type: 'lesson',
                content: "The free body diagram (FBD) is the most important tool in statics. It isolates the body and shows all external forces acting on it.\n\n**DRAWING FBDs**\n1. Isolate the body from its surroundings\n2. Draw the body's outline\n3. Show all external forces: applied loads, weights, reaction forces\n4. Label all forces and dimensions\n5. Choose a coordinate system\n\n**SUPPORT REACTIONS**\n• Pin/hinge: Rx, Ry (2 unknowns in 2D)\n• Roller: R perpendicular to surface (1 unknown)\n• Fixed support: Rx, Ry, M (3 unknowns in 2D)\n• Cable/rope: Tension along the cable\n\n**EQUILIBRIUM EQUATIONS (2D)**\nΣFx = 0 (horizontal equilibrium)\nΣFy = 0 (vertical equilibrium)\nΣM = 0 (moment equilibrium about any point)\n\nThese 3 equations can solve for at most 3 unknowns in 2D.\n\n**EQUILIBRIUM EQUATIONS (3D)**\nΣFx = 0, ΣFy = 0, ΣFz = 0\nΣMx = 0, ΣMy = 0, ΣMz = 0\n\n6 equations for 6 unknowns in 3D.\n\n**STRATEGY**\n1. Draw FBD carefully\n2. Count unknowns - check if determinant (statically determinate)\n3. Choose moment point to eliminate unknowns\n4. Write equilibrium equations\n5. Solve system of equations",
                keyPoints: [
                  'FBD shows all external forces on isolated body',
                  '2D: 3 equations (ΣFx=0, ΣFy=0, ΣM=0)',
                  '3D: 6 equations (3 force + 3 moment)',
                  'Choose moment point to eliminate unknowns'
                ],
                tips: ['When taking moments, choose a point where multiple unknown forces act - this eliminates them from the moment equation.']
              }
            ]
          }
        ]
      },
      {
        id: 'mae213-ch2',
        number: 2,
        title: 'Structures and Friction',
        duration: '4hr',
        topics: [
          {
            id: 'mae213-ch2-t1',
            number: '2.1',
            title: 'Trusses',
            lessons: [
              {
                id: 'mae213-ch2-t1-l1',
                title: 'Method of Joints and Sections',
                duration: '25 min',
                type: 'lesson',
                content: "Trusses are structures made of straight members connected at joints. Members experience only axial forces (tension or compression).\n\n**ASSUMPTIONS**\n• All joints are pins (no moments)\n• Loads applied only at joints\n• Members are two-force members (force along the member)\n\n**METHOD OF JOINTS**\nAnalyze equilibrium of each joint:\n1. Find reaction forces first\n2. Start at a joint with ≤2 unknowns\n3. Apply ΣFx = 0, ΣFy = 0 at the joint\n4. Move to adjacent joints\n\nConvention:\n• Assume tension (force pulling away from joint)\n• If result is negative, member is in compression\n\n**METHOD OF SECTIONS**\nCut the truss and analyze a section:\n1. Make a cut through ≤3 unknown members\n2. Draw FBD of one section\n3. Apply 3 equilibrium equations\n\nUse when you need only certain member forces, not all of them.\n\n**ZERO-FORCE MEMBERS**\nIdentify by inspection:\n• At a joint with 2 non-collinear members and no external load: both are zero-force\n• At a joint with 3 members, 2 collinear, no load: the non-collinear member is zero-force\n\nZero-force members provide stability but carry no load under given loading conditions.",
                keyPoints: [
                  'Truss members carry only axial forces',
                  'Method of joints: ΣF = 0 at each joint',
                  'Method of sections: cut and apply equilibrium to section',
                  'Identify zero-force members by inspection'
                ],
                visualExamples: [
                  {
                    title: 'Truss Analysis Methods',
                    mainFormula: 'ΣFx = 0, ΣFy = 0 at each joint',
                    formulaBoxes: [
                      { formula: 'Method of Joints', description: 'Analyze each joint sequentially', highlight: true },
                      { formula: 'Method of Sections', description: 'Cut through ≤3 members', highlight: true },
                      { formula: 'Tension (+), Compression (−)', description: 'Sign convention', highlight: false }
                    ],
                    explanation: 'Choose the method based on what you need to find. Sections is faster for single members.'
                  }
                ]
              }
            ]
          },
          {
            id: 'mae213-ch2-t2',
            number: '2.2',
            title: 'Friction',
            lessons: [
              {
                id: 'mae213-ch2-t2-l1',
                title: 'Dry Friction and Applications',
                duration: '20 min',
                type: 'lesson',
                content: "Friction opposes relative motion or the tendency of motion between surfaces in contact.\n\n**COULOMB FRICTION MODEL**\nStatic friction: f ≤ μs N (impending motion)\nKinetic friction: f = μk N (during sliding)\n\nwhere:\n• f = friction force (parallel to surface)\n• N = normal force (perpendicular to surface)\n• μs = coefficient of static friction\n• μk = coefficient of kinetic friction (μk < μs)\n\n**FRICTION FORCE DIRECTION**\nFriction opposes the direction of impending or actual motion.\n\n**DETERMINING IF MOTION OCCURS**\n1. Assume no motion (static case)\n2. Solve for required friction f\n3. Check if f ≤ μs N\n   • If yes: equilibrium, body doesn't move\n   • If no: motion occurs, use f = μk N\n\n**ANGLE OF FRICTION**\ntan φs = μs\n\nIf the resultant of N and f makes angle > φs with normal, impending slip.\n\n**WEDGE PROBLEMS**\nApply equilibrium to each block:\n• Friction forces oppose relative motion direction\n• Self-locking: wedge stays in place when force removed\n\n**BELT FRICTION**\nT₂/T₁ = e^(μβ)\n\nwhere β is the angle of contact in radians, T₂ > T₁.",
                keyPoints: [
                  'Static: f ≤ μs N; Kinetic: f = μk N',
                  'Friction opposes motion/tendency of motion',
                  'Check if required f exceeds μs N for slip',
                  'Belt friction: T₂/T₁ = e^(μβ)'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mae213-ch3',
        number: 3,
        title: 'Centroids and Moments of Inertia',
        duration: '3hr',
        topics: [
          {
            id: 'mae213-ch3-t1',
            number: '3.1',
            title: 'Center of Gravity and Centroids',
            lessons: [
              {
                id: 'mae213-ch3-t1-l1',
                title: 'Finding Centroids of Composite Shapes',
                duration: '18 min',
                type: 'lesson',
                content: "The centroid is the geometric center of a shape. For uniform materials, the center of mass coincides with the centroid.\n\n**CENTROID FORMULAS**\nFor areas:\nx̄ = ∫x dA / ∫dA = Σ(xi Ai) / ΣAi\nȳ = ∫y dA / ∫dA = Σ(yi Ai) / ΣAi\n\n**COMPOSITE SHAPES**\nBreak complex shapes into simple shapes with known centroids:\n1. Rectangle: centroid at center (b/2, h/2)\n2. Triangle: centroid at (b/3, h/3) from corner\n3. Circle: centroid at center\n4. Semicircle: ȳ = 4r/(3π) from diameter\n\n**PROCEDURE**\n1. Divide into simple shapes\n2. Calculate area Ai and centroid (xi, yi) of each\n3. For holes, use negative area\n4. Apply: x̄ = Σ(xi Ai) / ΣAi\n\n**EXAMPLE**\nL-shaped section: divide into two rectangles\nA₁ = b₁h₁ at (x₁, y₁)\nA₂ = b₂h₂ at (x₂, y₂)\nx̄ = (A₁x₁ + A₂x₂)/(A₁ + A₂)\n\n**SYMMETRY**\nIf a shape has an axis of symmetry, the centroid lies on that axis.",
                keyPoints: [
                  'Centroid: x̄ = Σ(xi Ai)/ΣAi',
                  'Break complex shapes into simple parts',
                  'Holes use negative area',
                  'Centroid lies on axes of symmetry'
                ],
                visualExamples: [
                  {
                    title: 'Centroid of Composite Area',
                    mainFormula: 'x̄ = Σ(xi·Ai) / ΣAi',
                    formulaBoxes: [
                      { formula: 'Rectangle: (b/2, h/2)', description: 'Centroid at center', highlight: true },
                      { formula: 'Triangle: (b/3, h/3)', description: 'From right angle corner', highlight: true },
                      { formula: 'Circle: at center', description: 'Radius r', highlight: false }
                    ],
                    explanation: 'The weighted average of individual centroids gives the composite centroid.'
                  }
                ]
              }
            ]
          },
          {
            id: 'mae213-ch3-t2',
            number: '3.2',
            title: 'Moments of Inertia',
            lessons: [
              {
                id: 'mae213-ch3-t2-l1',
                title: 'Area Moments of Inertia',
                duration: '22 min',
                type: 'lesson',
                content: "The moment of inertia measures resistance to bending. Larger I means greater stiffness.\n\n**DEFINITIONS**\nIx = ∫y² dA (about x-axis)\nIy = ∫x² dA (about y-axis)\nJ = ∫r² dA = Ix + Iy (polar moment of inertia)\n\n**COMMON SHAPES**\nRectangle (width b, height h, about centroidal axes):\nIx = bh³/12, Iy = hb³/12\n\nCircle (radius r):\nIx = Iy = πr⁴/4, J = πr⁴/2\n\nTriangle (base b, height h, about base):\nI = bh³/12 (about centroid)\nI = bh³/36 (about apex)\n\n**PARALLEL AXIS THEOREM**\nI = Ī + Ad²\n\nwhere Ī is moment of inertia about centroidal axis, A is area, d is distance between axes.\n\nUse this to transfer moments of inertia to a different axis.\n\n**COMPOSITE SECTIONS**\n1. Find centroid of composite section\n2. Calculate I about centroid for each part using parallel axis theorem\n3. Sum all contributions\n\nI-beams are efficient because material is placed far from the centroid, maximizing I.",
                keyPoints: [
                  'Ix = ∫y² dA measures bending resistance',
                  'Parallel axis: I = Ī + Ad²',
                  'Rectangle: I = bh³/12 about centroid',
                  'I-beams place material far from neutral axis'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== MAE 241 - Thermodynamics ====================
  {
    id: 'mae241',
    title: 'Thermodynamics',
    code: 'MAE 241',
    subject: 'mae',
    description: 'First and second laws of thermodynamics, properties of pure substances, entropy, power and refrigeration cycles',
    chapters: [
      {
        id: 'mae241-ch1',
        number: 1,
        title: 'Basic Concepts and Properties',
        duration: '4hr',
        topics: [
          {
            id: 'mae241-ch1-t1',
            number: '1.1',
            title: 'Thermodynamic Systems and Properties',
            lessons: [
              {
                id: 'mae241-ch1-t1-l1',
                title: 'Systems, Properties, and State',
                duration: '18 min',
                type: 'lesson',
                content: "Thermodynamics studies energy and its transformations. It's essential for understanding engines, power plants, refrigeration, and more.\n\n**SYSTEM TYPES**\n• Closed system (control mass): Fixed amount of mass, no mass crosses boundary. Energy can cross.\n• Open system (control volume): Mass and energy can cross the boundary.\n• Isolated system: No mass or energy crosses boundary.\n\n**PROPERTIES**\nIntensive: Independent of mass (T, P, ρ)\nExtensive: Depend on mass (m, V, E)\nSpecific: Extensive per unit mass (v = V/m, e = E/m)\n\n**STATE AND EQUILIBRIUM**\nState: Condition described by properties (P, T, v, etc.)\nEquilibrium: No unbalanced driving forces\n• Thermal equilibrium: uniform T\n• Mechanical equilibrium: uniform P\n• Phase equilibrium: stable phase proportions\n\n**PROCESS AND CYCLE**\nProcess: Change from one state to another\nCycle: Returns to initial state\n\nProcess types:\n• Isothermal: constant T\n• Isobaric: constant P\n• Isochoric: constant V\n• Adiabatic: no heat transfer\n• Isentropic: constant entropy (reversible + adiabatic)\n\n**ZEROTH LAW**\nIf A is in thermal equilibrium with C, and B is in thermal equilibrium with C, then A is in thermal equilibrium with B. This is the basis for temperature measurement.",
                keyPoints: [
                  'Closed system: fixed mass; Open system: mass can cross',
                  'Intensive properties don\'t depend on mass',
                  'Processes: isothermal, isobaric, isochoric, adiabatic',
                  'Zeroth law: basis for temperature'
                ],
                video: {
                  url: 'https://www.youtube.com/watch?v=SV7U4yAXL5I',
                  embedType: 'youtube',
                  description: 'Introduction to Thermodynamics'
                },
                flashcards: [
                  { id: 'thermo-fc1', front: 'What is the difference between intensive and extensive properties?', back: 'Intensive properties (T, P, ρ) don\'t depend on the amount of matter. Extensive properties (m, V, E) do depend on mass. Specific properties are extensive per unit mass.', hint: 'Would it change if you cut the system in half?' },
                  { id: 'thermo-fc2', front: 'What is an isentropic process?', back: 'A process with constant entropy - it is both reversible and adiabatic. This is the ideal model for turbines and compressors.', hint: 'No entropy change, no heat transfer' }
                ]
              },
              {
                id: 'mae241-ch1-t1-l2',
                title: 'Temperature and Pressure',
                duration: '15 min',
                type: 'lesson',
                content: "Temperature and pressure are fundamental properties in thermodynamics.\n\n**TEMPERATURE**\nTemperature measures the average kinetic energy of molecules.\n\nScales:\n• Celsius (°C): Water freezes at 0°C, boils at 100°C\n• Fahrenheit (°F): F = 1.8C + 32\n• Kelvin (K): K = C + 273.15 (absolute scale)\n• Rankine (R): R = F + 459.67\n\nAbsolute zero: 0 K = -273.15°C (no molecular motion)\n\n**PRESSURE**\nPressure = Force/Area\n\nUnits:\n• 1 Pa = 1 N/m²\n• 1 bar = 100 kPa\n• 1 atm = 101.325 kPa = 14.7 psi\n• 1 psi = 6.895 kPa\n\n**ABSOLUTE VS GAUGE PRESSURE**\nPabs = Pgauge + Patm\n\nGauge pressure is measured relative to atmospheric. Vacuum pressure is atmospheric minus absolute.\n\n**HYDROSTATIC PRESSURE**\nΔP = ρgh\n\nPressure increases with depth in a fluid. This is the basis for manometers.\n\n**IDEAL GAS**\nPV = nRT or Pv = RT\n\nwhere R is the specific gas constant (R = R̄/M, R̄ = 8.314 kJ/kmol·K)\n\nValid for low pressure, high temperature relative to critical point.",
                keyPoints: [
                  'Kelvin = Celsius + 273.15',
                  'Pabs = Pgauge + Patm',
                  'Hydrostatic: ΔP = ρgh',
                  'Ideal gas: Pv = RT'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'mae241-ch2',
        number: 2,
        title: 'First Law of Thermodynamics',
        duration: '5hr',
        topics: [
          {
            id: 'mae241-ch2-t1',
            number: '2.1',
            title: 'Energy and the First Law',
            lessons: [
              {
                id: 'mae241-ch2-t1-l1',
                title: 'Energy Forms and the First Law',
                duration: '20 min',
                type: 'lesson',
                content: "The First Law is conservation of energy: energy cannot be created or destroyed, only converted.\n\n**FORMS OF ENERGY**\n• Internal energy (U): Molecular kinetic and potential energy\n• Kinetic energy (KE): KE = ½mv²\n• Potential energy (PE): PE = mgz\n• Total energy: E = U + KE + PE\n\n**HEAT AND WORK**\nHeat (Q): Energy transfer due to temperature difference\nWork (W): Energy transfer by force through displacement\n\nSign convention (many textbooks):\n• Q > 0: Heat added to system\n• W > 0: Work done by system\n\n**FIRST LAW FOR CLOSED SYSTEMS**\nΔU = Q - W (or Q = ΔU + W)\n\nFor a cycle: ΔU = 0, so Q = W\n\n**SPECIFIC HEATS**\ncv = (∂u/∂T)v : specific heat at constant volume\ncp = (∂h/∂T)p : specific heat at constant pressure\n\nFor ideal gases:\nΔu = cv ΔT\nΔh = cp ΔT\ncp - cv = R\nγ = cp/cv (specific heat ratio)\n\n**WORK MODES**\n• Boundary work: W = ∫P dV\n• Shaft work: rotating shaft\n• Electrical work: W = VIt\n\nFor quasi-equilibrium processes, W = ∫P dV (area under P-V curve).",
                keyPoints: [
                  'First Law: Q = ΔU + W (closed system)',
                  'Heat flows due to ΔT; work is force × displacement',
                  'Ideal gas: Δu = cvΔT, Δh = cpΔT',
                  'Boundary work: W = ∫P dV'
                ],
                visualExamples: [
                  {
                    title: 'First Law of Thermodynamics',
                    mainFormula: 'ΔU = Q - W',
                    formulaBoxes: [
                      { formula: 'Q = heat added', description: 'Energy in by heat transfer', highlight: true },
                      { formula: 'W = work done by system', description: 'Energy out as work', highlight: true },
                      { formula: 'ΔU = change in internal energy', description: 'Energy stored in system', highlight: false }
                    ],
                    explanation: 'Energy in (Q) minus energy out (W) equals energy stored (ΔU).'
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== MAE 384 - Advanced Mathematical Methods ====================
  {
    id: 'mae384',
    title: 'Advanced Mathematical Methods for Engineers',
    code: 'MAE 384',
    subject: 'mae',
    description: 'ODEs, Laplace transforms, Fourier series, PDEs, linear algebra for engineering applications',
    chapters: [
      {
        id: 'mae384-ch1',
        number: 1,
        title: 'Ordinary Differential Equations',
        duration: '6hr',
        topics: [
          {
            id: 'mae384-ch1-t1',
            number: '1.1',
            title: 'First-Order ODEs',
            lessons: [
              {
                id: 'mae384-ch1-t1-l1',
                title: 'Separable and Linear First-Order ODEs',
                duration: '22 min',
                type: 'lesson',
                content: "ODEs model dynamic systems in engineering. Mastering solution techniques is essential.\n\n**SEPARABLE EQUATIONS**\nForm: dy/dx = f(x)g(y)\n\nSeparate variables: dy/g(y) = f(x)dx\nIntegrate both sides: ∫dy/g(y) = ∫f(x)dx + C\n\nExample: dy/dx = xy\ndy/y = x dx\nln|y| = x²/2 + C\ny = Ae^(x²/2)\n\n**FIRST-ORDER LINEAR**\nForm: dy/dx + P(x)y = Q(x)\n\nIntegrating factor: μ(x) = e^∫P(x)dx\n\nMultiply through: d/dx[μy] = μQ\nIntegrate: y = (1/μ)∫μQ dx + C/μ\n\nExample: dy/dx + 2y = e^x\nμ = e^∫2dx = e^2x\nd/dx[e^2x y] = e^3x\ne^2x y = e^3x/3 + C\ny = e^x/3 + Ce^(-2x)\n\n**INITIAL VALUE PROBLEMS**\nGiven y(x₀) = y₀, use initial condition to find C.\n\n**EXACT EQUATIONS**\nForm: M(x,y)dx + N(x,y)dy = 0\nExact if ∂M/∂y = ∂N/∂x\n\nSolution: F(x,y) = C where\n∂F/∂x = M and ∂F/∂y = N",
                keyPoints: [
                  'Separable: separate variables and integrate',
                  'Linear: multiply by integrating factor μ = e^∫Pdx',
                  'Exact: check if ∂M/∂y = ∂N/∂x',
                  'Use initial conditions to find constants'
                ],
                video: {
                  url: 'https://www.youtube.com/watch?v=6o7b9yyhH7k',
                  embedType: 'youtube',
                  description: 'First Order ODEs'
                },
                flashcards: [
                  { id: 'ode-fc1', front: 'What is an integrating factor for y\' + P(x)y = Q(x)?', back: 'μ(x) = e^∫P(x)dx. Multiply the equation by μ to make the left side d/dx[μy], then integrate.', hint: 'Exponent of integral of P' }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== IEE 380 - Probability and Statistics ====================
  {
    id: 'iee380',
    title: 'Probability and Statistics for Engineering',
    code: 'IEE 380',
    subject: 'iee',
    description: 'Probability theory, random variables, distributions, hypothesis testing, regression for engineering applications',
    chapters: [
      {
        id: 'iee380-ch1',
        number: 1,
        title: 'Probability Fundamentals',
        duration: '4hr',
        topics: [
          {
            id: 'iee380-ch1-t1',
            number: '1.1',
            title: 'Basic Probability',
            lessons: [
              {
                id: 'iee380-ch1-t1-l1',
                title: 'Probability Axioms and Rules',
                duration: '18 min',
                type: 'lesson',
                content: "Probability quantifies uncertainty. Essential for quality control, reliability, and decision-making in engineering.\n\n**SAMPLE SPACE AND EVENTS**\nSample space S: Set of all possible outcomes\nEvent A: Subset of S\nComplement A': Everything not in A\n\n**PROBABILITY AXIOMS**\n1. P(A) ≥ 0 for any event A\n2. P(S) = 1\n3. For mutually exclusive events: P(A∪B) = P(A) + P(B)\n\n**ADDITION RULE**\nP(A∪B) = P(A) + P(B) - P(A∩B)\n\nFor mutually exclusive events (A∩B = ∅):\nP(A∪B) = P(A) + P(B)\n\n**CONDITIONAL PROBABILITY**\nP(A|B) = P(A∩B)/P(B)\n\nProbability of A given B has occurred.\n\n**MULTIPLICATION RULE**\nP(A∩B) = P(A|B)P(B) = P(B|A)P(A)\n\n**INDEPENDENCE**\nA and B are independent if:\nP(A∩B) = P(A)P(B)\nEquivalently: P(A|B) = P(A)\n\n**BAYES' THEOREM**\nP(A|B) = P(B|A)P(A)/P(B)\n\nOr with partitions:\nP(Ai|B) = P(B|Ai)P(Ai) / Σ P(B|Aj)P(Aj)",
                keyPoints: [
                  'P(A∪B) = P(A) + P(B) - P(A∩B)',
                  'P(A|B) = P(A∩B)/P(B)',
                  'Independent: P(A∩B) = P(A)P(B)',
                  'Bayes: P(A|B) = P(B|A)P(A)/P(B)'
                ],
                video: {
                  url: 'https://www.youtube.com/watch?v=uzkc-qNVoOk',
                  embedType: 'youtube',
                  description: 'Bayes\' Theorem'
                },
                visualExamples: [
                  {
                    title: 'Probability Rules',
                    mainFormula: 'P(A∪B) = P(A) + P(B) - P(A∩B)',
                    formulaBoxes: [
                      { formula: 'P(A∩B) = P(A|B)P(B)', description: 'Multiplication rule', highlight: true },
                      { formula: 'P(A|B) = P(A∩B)/P(B)', description: 'Conditional probability', highlight: true },
                      { formula: 'P(A\'') = 1 - P(A)', description: 'Complement rule', highlight: false }
                    ],
                    explanation: 'Master these fundamental rules to solve complex probability problems.'
                  }
                ],
                flashcards: [
                  { id: 'prob-fc1', front: 'What does it mean for events to be mutually exclusive?', back: 'Events A and B are mutually exclusive if they cannot occur together: A∩B = ∅. This means P(A∩B) = 0, so P(A∪B) = P(A) + P(B).', hint: 'They can\'t happen at the same time' },
                  { id: 'prob-fc2', front: 'What does it mean for events to be independent?', back: 'A and B are independent if the occurrence of one doesn\'t affect the probability of the other: P(A|B) = P(A) or equivalently P(A∩B) = P(A)P(B).', hint: 'One doesn\'t influence the other' }
                ]
              },
              {
                id: 'iee380-ch1-t1-l2',
                title: 'Counting Methods',
                duration: '16 min',
                type: 'lesson',
                content: "Counting is essential for computing probabilities when outcomes are equally likely.\n\n**FUNDAMENTAL COUNTING PRINCIPLE**\nIf task 1 can be done n₁ ways and task 2 can be done n₂ ways, then both can be done n₁ × n₂ ways.\n\n**PERMUTATIONS**\nOrderings of objects where order matters.\n\nn objects taken r at a time:\nP(n,r) = n!/(n-r)!\n\nAll n objects: P(n,n) = n!\n\nWith repetition allowed: n^r\n\n**COMBINATIONS**\nSelections where order doesn't matter.\n\nn objects taken r at a time:\nC(n,r) = n!/[r!(n-r)!] = (n choose r)\n\n**PERMUTATIONS WITH IDENTICAL OBJECTS**\nn objects with n₁ identical of type 1, n₂ identical of type 2, etc.:\nn!/(n₁!n₂!...)\n\n**EXAMPLE**\nHow many ways to choose 3 people from 10 for a committee?\nOrder doesn't matter → C(10,3) = 120\n\nHow many ways to arrange them in president, VP, secretary?\nOrder matters → P(10,3) = 720\n\n**BINOMIAL COEFFICIENT PROPERTIES**\nC(n,r) = C(n,n-r)\nC(n,0) = C(n,n) = 1\nC(n,r) = C(n-1,r-1) + C(n-1,r) (Pascal's triangle)",
                keyPoints: [
                  'Permutation (order matters): P(n,r) = n!/(n-r)!',
                  'Combination (order doesn\'t matter): C(n,r) = n!/[r!(n-r)!]',
                  'With repetition: n^r permutations',
                  'Fundamental principle: multiply counts'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'iee380-ch2',
        number: 2,
        title: 'Random Variables and Distributions',
        duration: '5hr',
        topics: [
          {
            id: 'iee380-ch2-t1',
            number: '2.1',
            title: 'Discrete Random Variables',
            lessons: [
              {
                id: 'iee380-ch2-t1-l1',
                title: 'PMF, CDF, and Common Discrete Distributions',
                duration: '20 min',
                type: 'lesson',
                content: "A random variable assigns numerical values to outcomes. Discrete random variables take countable values.\n\n**PROBABILITY MASS FUNCTION (PMF)**\np(x) = P(X = x)\n\nProperties:\n• p(x) ≥ 0\n• Σ p(x) = 1\n\n**CUMULATIVE DISTRIBUTION FUNCTION (CDF)**\nF(x) = P(X ≤ x) = Σ p(k) for k ≤ x\n\n**EXPECTED VALUE**\nE[X] = μ = Σ x·p(x)\n\nE[g(X)] = Σ g(x)·p(x)\nE[aX + b] = aE[X] + b\n\n**VARIANCE**\nVar(X) = σ² = E[(X-μ)²] = E[X²] - (E[X])²\n\nVar(aX + b) = a²Var(X)\nσ = √Var(X) (standard deviation)\n\n**BINOMIAL DISTRIBUTION**\nX ~ Binomial(n, p): number of successes in n independent trials\np(x) = C(n,x)p^x(1-p)^(n-x), x = 0,1,...,n\nE[X] = np, Var(X) = np(1-p)\n\n**POISSON DISTRIBUTION**\nX ~ Poisson(λ): count of events in fixed interval\np(x) = e^(-λ)λ^x/x!, x = 0,1,2,...\nE[X] = Var(X) = λ\n\n**GEOMETRIC DISTRIBUTION**\nX ~ Geometric(p): trials until first success\np(x) = (1-p)^(x-1)p, x = 1,2,...\nE[X] = 1/p, Var(X) = (1-p)/p²",
                keyPoints: [
                  'PMF: p(x) = P(X=x); CDF: F(x) = P(X≤x)',
                  'E[X] = Σxp(x); Var(X) = E[X²] - (E[X])²',
                  'Binomial(n,p): E[X] = np',
                  'Poisson(λ): E[X] = Var(X) = λ'
                ],
                visualExamples: [
                  {
                    title: 'Common Discrete Distributions',
                    mainFormula: 'Binomial(n,p), Poisson(λ), Geometric(p)',
                    formulaBoxes: [
                      { formula: 'Binomial: C(n,x)p^x(1-p)^(n-x)', description: 'n trials, x successes', highlight: true },
                      { formula: 'Poisson: e^(-λ)λ^x/x!', description: 'Events in fixed interval', highlight: true },
                      { formula: 'Geometric: (1-p)^(x-1)p', description: 'Trials until success', highlight: false }
                    ],
                    explanation: 'Use Binomial for fixed trials, Poisson for rare events, Geometric for first success.'
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== IEE 376 - Operations Research ====================
  {
    id: 'iee376',
    title: 'Operations Research Deterministic Techniques',
    code: 'IEE 376',
    subject: 'iee',
    description: 'Linear programming, simplex method, duality, transportation problems, integer programming',
    chapters: [
      {
        id: 'iee376-ch1',
        number: 1,
        title: 'Linear Programming',
        duration: '5hr',
        topics: [
          {
            id: 'iee376-ch1-t1',
            number: '1.1',
            title: 'LP Formulation and Graphical Method',
            lessons: [
              {
                id: 'iee376-ch1-t1-l1',
                title: 'Formulating Linear Programs',
                duration: '20 min',
                type: 'lesson',
                content: "Linear Programming (LP) optimizes a linear objective function subject to linear constraints. Widely used in production planning, logistics, finance.\n\n**STANDARD FORM**\nMaximize: c^T x (objective function)\nSubject to: Ax ≤ b (constraints)\n           x ≥ 0 (non-negativity)\n\n**FORMULATION STEPS**\n1. Define decision variables (what you control)\n2. Write objective function (what you optimize)\n3. Write constraints (limitations)\n4. Add non-negativity constraints if applicable\n\n**EXAMPLE: PRODUCTION PLANNING**\nProducts A and B, limited machine hours and labor.\n\nVariables: x₁ = units of A, x₂ = units of B\n\nMaximize: 40x₁ + 50x₂ (profit)\nSubject to:\n2x₁ + 3x₂ ≤ 120 (machine hours)\n4x₁ + 2x₂ ≤ 100 (labor hours)\nx₁, x₂ ≥ 0\n\n**GRAPHICAL SOLUTION (2 variables)**\n1. Graph each constraint as a line\n2. Shade feasible region (intersection of all constraints)\n3. Find corner points of feasible region\n4. Evaluate objective at each corner\n5. Optimal solution is at a corner with best objective value\n\n**KEY PROPERTY**\nIf an LP has an optimal solution, at least one optimal solution occurs at a corner point (extreme point) of the feasible region.",
                keyPoints: [
                  'Define variables, objective, constraints',
                  'Standard form: max c^Tx subject to Ax ≤ b, x ≥ 0',
                  'Optimal solution at corner of feasible region',
                  'Graphical: evaluate objective at all corners'
                ],
                video: {
                  url: 'https://www.youtube.com/watch?v=Bzzqx1F23a8',
                  embedType: 'youtube',
                  description: 'Linear Programming Introduction'
                },
                flashcards: [
                  { id: 'lp-fc1', front: 'Why is the optimal LP solution always at a corner point?', back: 'The objective function is linear, so it increases in a fixed direction. Moving along the boundary of the convex feasible region, the optimum is reached at a vertex (corner).', hint: 'Convexity + linearity' }
                ]
              },
              {
                id: 'iee376-ch1-t1-l2',
                title: 'The Simplex Method',
                duration: '25 min',
                type: 'lesson',
                content: "The Simplex algorithm solves LPs by moving from corner to corner, improving the objective at each step.\n\n**CONVERTING TO STANDARD FORM**\n• ≤ constraints: Add slack variable s ≥ 0\n  Example: 2x₁ + 3x₂ ≤ 120 → 2x₁ + 3x₂ + s₁ = 120\n• ≥ constraints: Subtract surplus, add artificial variable\n• = constraints: Add artificial variable\n\n**INITIAL BASIC FEASIBLE SOLUTION**\nSlack variables form the initial basis.\nBasic variables = m (number of constraints)\nNon-basic variables = 0\n\n**SIMPLEX TABLEAU**\n| Basic | x₁ | x₂ | s₁ | s₂ | RHS |\n|-------|----|----|----|----|-----|\n| s₁    | 2  | 3  | 1  | 0  | 120 |\n| s₂    | 4  | 2  | 0  | 1  | 100 |\n| z     |-40 |-50 | 0  | 0  | 0   |\n\n**SIMPLEX STEPS**\n1. Choose entering variable: most negative coefficient in z-row\n2. Choose leaving variable: minimum ratio (RHS/entering column coefficient, for positive coefficients)\n3. Pivot: Make entering column a unit vector\n4. Repeat until no negative z-row coefficients\n\n**TERMINATION**\n• Optimal: All z-row coefficients ≥ 0\n• Unbounded: Entering column has no positive coefficients\n• Infeasible: Artificial variables remain in basis at positive value",
                keyPoints: [
                  'Add slack variables for ≤ constraints',
                  'Entering: most negative z-row coefficient',
                  'Leaving: minimum ratio test',
                  'Optimal when all z-row ≥ 0'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== IEE 300 - Economic Analysis for Engineers ====================
  {
    id: 'iee300',
    title: 'Economic Analysis for Engineers',
    code: 'IEE 300',
    subject: 'iee',
    description: 'Time value of money, economic equivalence, depreciation, project evaluation, decision making under uncertainty',
    chapters: [
      {
        id: 'iee300-ch1',
        number: 1,
        title: 'Time Value of Money',
        duration: '4hr',
        topics: [
          {
            id: 'iee300-ch1-t1',
            number: '1.1',
            title: 'Interest and Equivalence',
            lessons: [
              {
                id: 'iee300-ch1-t1-l1',
                title: 'Simple and Compound Interest',
                duration: '18 min',
                type: 'lesson',
                content: "Money has time value: a dollar today is worth more than a dollar tomorrow. This is fundamental to engineering economics.\n\n**SIMPLE INTEREST**\nInterest calculated only on principal.\nI = P × i × n\nF = P(1 + in)\n\nwhere P = principal, i = interest rate per period, n = number of periods\n\n**COMPOUND INTEREST**\nInterest calculated on principal + accumulated interest.\nF = P(1 + i)^n\n\n**TERMINOLOGY**\nP = Present value (today's amount)\nF = Future value (amount at time n)\nA = Annuity (equal periodic payment)\ni = Interest rate per period\nn = Number of periods\n\n**CASH FLOW DIAGRAMS**\n• Horizontal line = time axis\n• Arrows up = cash inflows (receipts)\n• Arrows down = cash outflows (payments)\n• Time 0 = present\n\n**EFFECTIVE INTEREST RATE**\nNominal rate r compounded m times per year:\nieff = (1 + r/m)^m - 1\n\nFor continuous compounding:\nieff = e^r - 1\n\n**EXAMPLE**\n$1000 at 8% annual compound interest for 5 years:\nF = 1000(1.08)^5 = $1,469.33",
                keyPoints: [
                  'Future value: F = P(1+i)^n',
                  'Simple interest: F = P(1+in)',
                  'Effective rate: ieff = (1+r/m)^m - 1',
                  'Draw cash flow diagrams'
                ],
                video: {
                  url: 'https://www.youtube.com/watch?v=pTmLQvMM-1M',
                  embedType: 'youtube',
                  description: 'Time Value of Money'
                },
                visualExamples: [
                  {
                    title: 'Compound Interest',
                    mainFormula: 'F = P(1 + i)^n',
                    formulaBoxes: [
                      { formula: 'P = present value', description: 'Amount today', highlight: false },
                      { formula: 'i = interest rate per period', description: 'As decimal (8% = 0.08)', highlight: false },
                      { formula: 'n = number of periods', description: 'Time in matching units', highlight: false },
                      { formula: 'F = future value', description: 'Amount at time n', highlight: true }
                    ],
                    explanation: 'The power of compounding: interest earns interest over time.'
                  }
                ],
                flashcards: [
                  { id: 'econ-fc1', front: 'What is the effective annual rate for 12% nominal compounded monthly?', back: 'ieff = (1 + 0.12/12)^12 - 1 = (1.01)^12 - 1 = 0.1268 or 12.68%. More compounding periods → higher effective rate.', hint: 'Use (1 + r/m)^m - 1' }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
