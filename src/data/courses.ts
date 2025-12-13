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
    chapters: [
      {
        id: 'calc1-ch1',
        number: 1,
        title: 'Limits and Continuity',
        duration: '55min',
        topics: [
          {
            id: 'calc1-ch1-t1',
            number: '1.1',
            title: 'Introduction to Limits',
            lessons: [
              {
                id: 'calc1-ch1-t1-l1',
                title: 'What is a Limit?',
                duration: '8 min',
                type: 'lesson',
                content: 'A limit describes what value a function approaches as the input gets closer to a specific point. Think of it like this: imagine you are walking toward a door but never quite touch it. The limit tells us where you are heading, even if you never actually arrive there.\n\nMathematically, we write the limit of f of x as x approaches a equals L. This means as x gets closer and closer to the value a, the function f of x gets closer and closer to the value L.\n\nLimits are fundamental to calculus because they help us understand behavior at boundaries, handle situations where direct substitution fails, and form the foundation for both derivatives and integrals.',
                keyPoints: [
                  'A limit describes the value a function approaches, not necessarily the value it reaches',
                  'Limits allow us to analyze function behavior near specific points',
                  'The limit may exist even when the function is undefined at that point'
                ],
                tips: ['When evaluating limits, first try direct substitution. If that gives you a valid answer, you are done. If you get an indeterminate form like 0 divided by 0, you need algebraic manipulation.']
              },
              {
                id: 'calc1-ch1-t1-l2',
                title: 'Example: Evaluating a Simple Limit',
                duration: '6 min',
                type: 'example',
                content: 'Let us find the limit of x squared plus 2x as x approaches 3.\n\nStep 1: Try direct substitution. Plug in x equals 3.\nWe get 3 squared plus 2 times 3 equals 9 plus 6 equals 15.\n\nStep 2: Verify the result. Since we got a valid number without any undefined expressions, the limit equals 15.\n\nThis example shows that polynomial functions are continuous everywhere, meaning you can always use direct substitution to find their limits.',
                keyPoints: [
                  'Polynomial functions allow direct substitution',
                  'Always check if your substitution gives a valid result'
                ]
              }
            ]
          },
          {
            id: 'calc1-ch1-t2',
            number: '1.2',
            title: 'One-Sided Limits',
            lessons: [
              {
                id: 'calc1-ch1-t2-l1',
                title: 'Left and Right Limits',
                duration: '10 min',
                type: 'lesson',
                content: 'Sometimes a function approaches different values depending on which direction you come from. A left-hand limit looks at what happens as x approaches from smaller values, written with a minus superscript. A right-hand limit looks at what happens as x approaches from larger values, written with a plus superscript.\n\nA two-sided limit exists only when both one-sided limits exist and are equal. If the left and right limits differ, the overall limit does not exist at that point.',
                keyPoints: [
                  'Left-hand limit: approach from values less than the target',
                  'Right-hand limit: approach from values greater than the target',
                  'The two-sided limit exists only when both one-sided limits are equal'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'calc1-ch2',
        number: 2,
        title: 'Derivatives',
        duration: '1.5hr',
        topics: [
          {
            id: 'calc1-ch2-t1',
            number: '2.1',
            title: 'Definition of the Derivative',
            lessons: [
              {
                id: 'calc1-ch2-t1-l1',
                title: 'The Derivative as a Rate of Change',
                duration: '12 min',
                type: 'lesson',
                content: 'The derivative measures how fast a function is changing at any given point. If you have a position versus time graph, the derivative gives you velocity, which is how fast your position is changing.\n\nFormally, the derivative of f at x equals the limit as h approaches zero of f of x plus h minus f of x, all divided by h. This formula calculates the slope of the tangent line to the curve at that point.\n\nThe derivative is written as f prime of x, or as dy dx when y is a function of x.',
                keyPoints: [
                  'Derivatives measure instantaneous rate of change',
                  'The derivative equals the slope of the tangent line',
                  'Common notations include f prime of x and dy dx'
                ],
                tips: ['Remember that the derivative at a point gives you the slope at exactly that point, not an average slope over an interval.']
              },
              {
                id: 'calc1-ch2-t1-l2',
                title: 'Example: Finding a Derivative from the Definition',
                duration: '8 min',
                type: 'example',
                content: 'Let us find the derivative of f of x equals x squared using the limit definition.\n\nStep 1: Write out the formula. The derivative equals the limit as h approaches zero of f of x plus h minus f of x divided by h.\n\nStep 2: Substitute f of x equals x squared. We get the limit of x plus h squared minus x squared divided by h.\n\nStep 3: Expand x plus h squared. That gives us x squared plus 2xh plus h squared minus x squared divided by h.\n\nStep 4: Simplify. The x squared terms cancel, leaving 2xh plus h squared divided by h.\n\nStep 5: Factor out h. We get h times 2x plus h divided by h, which simplifies to 2x plus h.\n\nStep 6: Take the limit as h approaches zero. The answer is 2x.\n\nTherefore, the derivative of x squared is 2x.',
                keyPoints: [
                  'The limit definition works for any differentiable function',
                  'Algebraic simplification is crucial before taking the limit',
                  'The derivative of x squared is 2x'
                ]
              }
            ]
          },
          {
            id: 'calc1-ch2-t2',
            number: '2.2',
            title: 'Power Rule',
            lessons: [
              {
                id: 'calc1-ch2-t2-l1',
                title: 'The Power Rule',
                duration: '7 min',
                type: 'lesson',
                content: 'The power rule is the most commonly used differentiation shortcut. For any function of the form x to the n, the derivative is n times x to the n minus 1.\n\nIn other words, you bring down the exponent as a coefficient and then reduce the exponent by one. This works for any real number exponent, including negative and fractional exponents.',
                keyPoints: [
                  'The derivative of x to the n is n times x to the n minus 1',
                  'Bring down the exponent, then subtract one from it',
                  'Works for all real exponents including fractions and negatives'
                ],
                tips: ['The power rule is so fundamental that you should memorize it immediately. It will save you enormous time throughout calculus.']
              },
              {
                id: 'calc1-ch2-t2-l2',
                title: 'Practice: Applying the Power Rule',
                duration: '10 min',
                type: 'practice',
                content: 'Problem: Find the derivative of f of x equals 5x cubed minus 3x squared plus 7x minus 4.\n\nSolution:\n\nStep 1: Apply the power rule to each term separately.\n\nFor 5x cubed: Bring down the 3, multiply by 5, reduce exponent. We get 15x squared.\n\nFor negative 3x squared: Bring down the 2, multiply by negative 3, reduce exponent. We get negative 6x.\n\nFor 7x: The exponent is 1, so we get 7 times x to the zero, which is just 7.\n\nFor the constant negative 4: The derivative of any constant is zero.\n\nStep 2: Combine the results. f prime of x equals 15x squared minus 6x plus 7.\n\nCheck your understanding: The derivative tells us the slope of the original function at any x value. For example, at x equals 2, the slope is 15 times 4 minus 12 plus 7, which equals 55.',
                keyPoints: [
                  'Apply the power rule term by term',
                  'Constants have a derivative of zero',
                  'Combine all terms for the final answer'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'calc1-ch3',
        number: 3,
        title: 'Integration',
        duration: '2hr',
        topics: [
          {
            id: 'calc1-ch3-t1',
            number: '3.1',
            title: 'Antiderivatives',
            lessons: [
              {
                id: 'calc1-ch3-t1-l1',
                title: 'What is an Antiderivative?',
                duration: '9 min',
                type: 'lesson',
                content: 'An antiderivative is the reverse of a derivative. If we know that the derivative of F of x equals f of x, then F is an antiderivative of f.\n\nThe process of finding antiderivatives is called integration. Since the derivative of a constant is zero, there are infinitely many antiderivatives for any function, differing only by a constant. We write this constant as C.\n\nFor example, the antiderivative of 2x is x squared plus C, because the derivative of x squared plus any constant gives us 2x.',
                keyPoints: [
                  'Antiderivatives reverse the differentiation process',
                  'Always add the constant C to indefinite integrals',
                  'Integration and differentiation are inverse operations'
                ],
                tips: ['To check your integration, differentiate your answer. If you get back the original function, your integration is correct.']
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'physics1',
    title: 'Physics I: Mechanics',
    code: 'PHY 121',
    subject: 'physics',
    description: 'Classical mechanics, motion, and forces',
    chapters: [
      {
        id: 'phys1-ch1',
        number: 1,
        title: 'Foundations / Introduction / Measurement',
        duration: '55min',
        topics: [
          {
            id: 'phys1-ch1-t1',
            number: '1.1',
            title: 'Units and Measurements',
            lessons: [
              {
                id: 'phys1-ch1-t1-l1',
                title: 'SI Units',
                duration: '6 min',
                type: 'lesson',
                content: 'Physics uses the International System of Units, known as SI units. The fundamental units are meters for length, kilograms for mass, and seconds for time. From these, we derive all other units.\n\nFor example, velocity is measured in meters per second, acceleration in meters per second squared, and force in Newtons, where one Newton equals one kilogram meter per second squared.',
                keyPoints: [
                  'The SI system provides a universal standard for measurements',
                  'Base units: meter, kilogram, second',
                  'Derived units are combinations of base units'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phys1-ch2',
        number: 2,
        title: 'Introduction to Vectors',
        duration: '1.2hr',
        topics: [
          {
            id: 'phys1-ch2-t1',
            number: '2.1',
            title: 'Vector Basics',
            lessons: [
              {
                id: 'phys1-ch2-t1-l1',
                title: 'Scalars vs Vectors',
                duration: '8 min',
                type: 'lesson',
                content: 'In physics, we work with two types of quantities. Scalars have only magnitude, like temperature, mass, or speed. Vectors have both magnitude and direction, like velocity, force, or displacement.\n\nWe represent vectors with arrows. The length shows magnitude, and the arrow points in the direction. When adding vectors, we use the head-to-tail method or break them into components.',
                keyPoints: [
                  'Scalars: magnitude only. Examples include mass, time, temperature',
                  'Vectors: magnitude plus direction. Examples include velocity, force, displacement',
                  'Vector addition uses the head-to-tail method or component addition'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phys1-ch3',
        number: 3,
        title: 'Motion in 1D, 2D, and 3D: Kinematics',
        duration: '4hr',
        topics: [
          {
            id: 'phys1-ch3-t1',
            number: '3.1',
            title: 'Position, Velocity, and Acceleration',
            lessons: [
              {
                id: 'phys1-ch3-t1-l1',
                title: 'Kinematic Variables',
                duration: '10 min',
                type: 'lesson',
                content: 'Motion is described using three key variables. Position tells us where an object is located relative to a reference point. Velocity tells us how fast the position is changing, including direction. Acceleration tells us how fast the velocity is changing.\n\nThe relationships between these form the kinematic equations. Velocity is the derivative of position with respect to time. Acceleration is the derivative of velocity with respect to time.',
                keyPoints: [
                  'Position: where an object is located',
                  'Velocity: rate of change of position with direction',
                  'Acceleration: rate of change of velocity'
                ],
                tips: ['When an object slows down, its acceleration is opposite to its velocity direction. This is sometimes called deceleration, but in physics we usually just use negative acceleration.']
              }
            ]
          }
        ]
      },
      {
        id: 'phys1-ch4',
        number: 4,
        title: "Newton's Laws of Motion: Forces and Dynamics",
        duration: '4hr',
        topics: [
          {
            id: 'phys1-ch4-t1',
            number: '4.1',
            title: 'Free Body Diagrams',
            lessons: [
              {
                id: 'phys1-ch4-t1-l1',
                title: 'Drawing Free Body Diagrams',
                duration: '8 min',
                type: 'lesson',
                content: 'A free body diagram is a sketch that shows all the forces acting on a single object. We represent the object as a dot or simple shape and draw arrows for each force, with the arrow length indicating the relative magnitude.\n\nCommon forces include weight pointing downward, normal force perpendicular to surfaces, tension along ropes or strings, and friction opposing motion.',
                keyPoints: [
                  'Isolate the object of interest',
                  'Draw all forces as arrows starting from the object',
                  'Arrow length represents relative force magnitude'
                ]
              }
            ]
          },
          {
            id: 'phys1-ch4-t2',
            number: '4.2',
            title: "Newton's Laws of Motion",
            lessons: [
              {
                id: 'phys1-ch4-t2-l1',
                title: 'The Three Laws',
                duration: '12 min',
                type: 'lesson',
                content: "Newton's three laws form the foundation of classical mechanics.\n\nThe first law states that an object remains at rest or in uniform motion unless acted upon by a net external force. This is the law of inertia.\n\nThe second law quantifies force. The net force on an object equals its mass times its acceleration. We write this as F equals m a.\n\nThe third law states that for every action, there is an equal and opposite reaction. When you push on a wall, the wall pushes back on you with equal force.",
                keyPoints: [
                  'First Law: Objects maintain their state of motion without external force',
                  'Second Law: F equals m a connects force, mass, and acceleration',
                  'Third Law: Forces come in equal and opposite pairs'
                ],
                tips: ['The third law pairs act on different objects. When analyzing a single object, you only consider forces acting ON that object, not forces it exerts on others.']
              }
            ]
          },
          {
            id: 'phys1-ch4-t3',
            number: '4.3',
            title: 'Tension',
            lessons: [
              {
                id: 'phys1-ch4-t3-l1',
                title: 'Understanding Tension',
                duration: '4 min',
                type: 'lesson',
                content: 'When we exert a force by a rope, a chain, or a string, there is a tension force. Usually this rope is massless, so we do not have to consider it as another body in our free-body diagram.\n\nTension force is always parallel to the rope, chain, or string and is pointing away from the object. In other words, you can only pull with a rope or string, never push.',
                keyPoints: [
                  'Tension force is always parallel to the rope, chain, or string and pointing away from the object',
                  'You can only pull with a rope or string, never push',
                  'The rope or string can be used in conjunction with pulleys which are usually weightless and frictionless in problems'
                ],
                tips: ['Tension is the same at any point of a string, chain or rope. However, two ropes, chains, or strings attached to an object might have different tensions.']
              },
              {
                id: 'phys1-ch4-t3-l2',
                title: "Example: Force and Newton's Laws of Motion",
                duration: '7 min',
                type: 'example',
                content: 'Problem: A box with mass 10 kilograms hangs from a rope attached to the ceiling. What is the tension in the rope?\n\nStep 1: Draw the free body diagram. The box has weight W pointing down and tension T pointing up.\n\nStep 2: Since the box is stationary, the net force is zero. Therefore T minus W equals zero.\n\nStep 3: Calculate weight. W equals m g equals 10 times 9.8 equals 98 Newtons.\n\nStep 4: Solve for tension. T equals W equals 98 Newtons.\n\nThe tension in the rope is 98 Newtons.',
                keyPoints: [
                  'For stationary objects, forces are balanced',
                  'Weight equals mass times gravitational acceleration',
                  'Draw the free body diagram first, then apply Newton\'s second law'
                ]
              },
              {
                id: 'phys1-ch4-t3-l3',
                title: 'Practice: Box Hanging from Two Wires',
                duration: '8 min',
                type: 'practice',
                content: 'Problem: A 5 kilogram box hangs from two wires at angles of 30 degrees and 60 degrees from horizontal. Find the tension in each wire.\n\nStep 1: Draw the free body diagram. Weight W points down, tension T1 points along the first wire at 30 degrees above horizontal, T2 points along the second wire at 60 degrees above horizontal.\n\nStep 2: Set up equilibrium equations. In the x direction: T1 cos 30 equals T2 cos 60. In the y direction: T1 sin 30 plus T2 sin 60 equals W.\n\nStep 3: Calculate weight. W equals 5 times 9.8 equals 49 Newtons.\n\nStep 4: Solve the system. From the x equation: T1 times 0.866 equals T2 times 0.5, so T1 equals 0.577 T2.\n\nSubstitute into y equation: 0.577 T2 times 0.5 plus T2 times 0.866 equals 49. Solving gives T2 equals 42.4 Newtons and T1 equals 24.5 Newtons.',
                keyPoints: [
                  'Break tension forces into x and y components',
                  'Apply equilibrium in both directions',
                  'Solve the resulting system of equations'
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'chem1',
    title: 'General Chemistry I',
    code: 'CHM 113',
    subject: 'chemistry',
    description: 'Atomic structure, bonding, and reactions',
    chapters: [
      {
        id: 'chem1-ch1',
        number: 1,
        title: 'Atomic Structure',
        duration: '1hr',
        topics: [
          {
            id: 'chem1-ch1-t1',
            number: '1.1',
            title: 'Atomic Theory',
            lessons: [
              {
                id: 'chem1-ch1-t1-l1',
                title: 'Structure of the Atom',
                duration: '10 min',
                type: 'lesson',
                content: 'An atom consists of a nucleus containing protons and neutrons, surrounded by electrons in orbitals. Protons carry positive charge, electrons carry negative charge, and neutrons are neutral.\n\nThe atomic number equals the number of protons and defines the element. The mass number equals protons plus neutrons. Isotopes are atoms of the same element with different numbers of neutrons.',
                keyPoints: [
                  'Protons are positive, electrons are negative, neutrons are neutral',
                  'Atomic number equals the number of protons',
                  'Isotopes have the same atomic number but different mass numbers'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'chem1-ch2',
        number: 2,
        title: 'Chemical Bonding',
        duration: '1.5hr',
        topics: [
          {
            id: 'chem1-ch2-t1',
            number: '2.1',
            title: 'Types of Bonds',
            lessons: [
              {
                id: 'chem1-ch2-t1-l1',
                title: 'Ionic and Covalent Bonds',
                duration: '12 min',
                type: 'lesson',
                content: 'Atoms bond to achieve more stable electron configurations. In ionic bonds, electrons transfer from one atom to another, creating oppositely charged ions that attract each other. Metals typically lose electrons, nonmetals gain them.\n\nIn covalent bonds, atoms share electrons. This occurs between nonmetal atoms. The shared electrons belong to both atoms simultaneously. Bonds can be single, double, or triple depending on how many electron pairs are shared.',
                keyPoints: [
                  'Ionic bonds involve electron transfer between metals and nonmetals',
                  'Covalent bonds involve electron sharing between nonmetals',
                  'Bond type affects properties like melting point and conductivity'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'chem1-ch3',
        number: 3,
        title: 'Stoichiometry',
        duration: '2hr',
        topics: [
          {
            id: 'chem1-ch3-t1',
            number: '3.1',
            title: 'The Mole Concept',
            lessons: [
              {
                id: 'chem1-ch3-t1-l1',
                title: 'Avogadro\'s Number and the Mole',
                duration: '8 min',
                type: 'lesson',
                content: 'A mole is a counting unit equal to 6.022 times 10 to the 23rd particles. This number is called Avogadro\'s number. Just like a dozen means 12, a mole means 6.022 times 10 to the 23rd.\n\nThe molar mass of a substance is the mass of one mole, expressed in grams per mole. It numerically equals the atomic or molecular mass in atomic mass units. For example, water has a molar mass of about 18 grams per mole.',
                keyPoints: [
                  'One mole equals 6.022 times 10 to the 23rd particles',
                  'Molar mass connects mass to number of particles',
                  'Use molar mass to convert between grams and moles'
                ],
                tips: ['Always check your units when doing mole calculations. Grams should cancel with grams, leaving moles, or vice versa.']
              },
              {
                id: 'chem1-ch3-t1-l2',
                title: 'Example: Mole Calculations',
                duration: '6 min',
                type: 'example',
                content: 'Problem: How many moles are in 36 grams of water?\n\nStep 1: Find the molar mass of water. H2O has 2 hydrogen atoms at about 1 gram per mole each, plus 1 oxygen at 16 grams per mole. Total is 18 grams per mole.\n\nStep 2: Convert grams to moles. Moles equals mass divided by molar mass. 36 grams divided by 18 grams per mole equals 2 moles.\n\nThere are 2 moles of water in 36 grams.',
                keyPoints: [
                  'Add up atomic masses to get molecular mass',
                  'Divide mass by molar mass to get moles',
                  'Multiply moles by molar mass to get mass'
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
