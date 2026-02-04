import { Course } from '@/types/course';

// Electrical Engineering courses
export const eeeCourses: Course[] = [
  // ==================== EEE 202 - Circuits I ====================
  {
    id: 'eee202',
    title: 'Circuits I',
    code: 'EEE 202',
    subject: 'eee',
    description: 'Basic circuit analysis, resistive circuits, network theorems, capacitors and inductors, first and second order circuits',
    chapters: [
      {
        id: 'eee202-ch1',
        number: 1,
        title: 'Circuit Fundamentals',
        duration: '4hr',
        topics: [
          {
            id: 'eee202-ch1-t1',
            number: '1.1',
            title: 'Basic Concepts and Definitions',
            lessons: [
              {
                id: 'eee202-ch1-t1-l1',
                title: 'Charge, Current, Voltage, and Power',
                duration: '20 min',
                type: 'lesson',
                content: `## What is an Electric Circuit?

An electric circuit is a closed path through which electric current can flow. Understanding circuits is fundamental to all of electrical engineering.

**CHARGE (q)**
• The most basic quantity in electrical engineering
• Measured in Coulombs (C)
• An electron carries a charge of -1.6 × 10⁻¹⁹ C

**CURRENT (i)**
• Current is the rate of flow of charge
• i = dq/dt
• Measured in Amperes (A), where 1 A = 1 C/s
• Conventional current flows from positive to negative
• Electron flow is opposite to conventional current

**VOLTAGE (v)**
• Also called electromotive force (EMF) or potential difference
• Energy required to move a unit charge between two points
• v = dw/dq where w is energy in Joules
• Measured in Volts (V), where 1 V = 1 J/C

**POWER (p)**
• Rate of energy transfer
• p = dw/dt = v × i
• Measured in Watts (W)
• Positive power = element absorbs power
• Negative power = element supplies power

**PASSIVE SIGN CONVENTION**
When current enters the positive terminal of an element:
• p = +vi (power absorbed)
When current enters the negative terminal:
• p = -vi (power supplied)`,
                keyPoints: [
                  'Current i = dq/dt (rate of charge flow)',
                  'Voltage v = dw/dq (energy per unit charge)',
                  'Power p = vi (instantaneous power)',
                  'Use passive sign convention consistently'
                ],
                tips: ['Always label current direction and voltage polarity before solving circuits.'],
                visualExamples: [
                  {
                    title: 'Fundamental Relationships',
                    mainFormula: 'p = v × i',
                    formulaBoxes: [
                      { formula: 'i = dq/dt', description: 'Current is charge flow rate', highlight: true },
                      { formula: 'v = dw/dq', description: 'Voltage is energy per charge', highlight: true },
                      { formula: 'p = dw/dt = vi', description: 'Power is energy rate', highlight: true }
                    ],
                    explanation: 'These three relationships form the foundation of circuit analysis.'
                  }
                ],
                flashcards: [
                  { id: 'eee-fc1', front: 'What is the unit of electrical charge?', back: 'Coulomb (C). One electron has charge -1.6 × 10⁻¹⁹ C', hint: 'Named after Charles-Augustin de Coulomb' },
                  { id: 'eee-fc2', front: 'What is the relationship between current and charge?', back: 'i = dq/dt. Current is the rate of change of charge with respect to time.', hint: 'Think of it as "flow rate"' },
                  { id: 'eee-fc3', front: 'What does the passive sign convention tell us?', back: 'If current enters the positive terminal: p = vi (absorbed). If current enters negative terminal: p = -vi (supplied).', hint: 'Sign of power indicates absorption or generation' }
                ]
              },
              {
                id: 'eee202-ch1-t1-l2',
                title: 'Ohm\'s Law and Resistance',
                duration: '18 min',
                type: 'lesson',
                content: `## Ohm's Law

The most fundamental relationship in circuit analysis, discovered by Georg Ohm in 1827.

**OHM'S LAW**
• v = iR
• The voltage across a resistor is proportional to the current through it
• R is the resistance, measured in Ohms (Ω)

**RESISTANCE**
• Property of a material that opposes current flow
• R = ρL/A where:
  ○ ρ = resistivity of material (Ω·m)
  ○ L = length of conductor
  ○ A = cross-sectional area

**CONDUCTANCE**
• G = 1/R
• Measured in Siemens (S)
• i = Gv (alternate form of Ohm's law)

**POWER IN RESISTORS**
Using Ohm's law with power formula:
• p = vi = i²R = v²/R
• Resistors always absorb power (dissipate as heat)
• Power is always positive for resistors

**SHORT AND OPEN CIRCUITS**
• Short circuit: R = 0, v = 0 (any current)
• Open circuit: R = ∞, i = 0 (any voltage)

**TEMPERATURE EFFECTS**
• For most conductors, R increases with temperature
• R(T) = R₀[1 + α(T - T₀)]
• α is the temperature coefficient of resistance`,
                keyPoints: [
                  'Ohm\'s Law: v = iR',
                  'Power in resistor: p = i²R = v²/R',
                  'Conductance G = 1/R (Siemens)',
                  'Resistors always dissipate power as heat'
                ],
                visualExamples: [
                  {
                    title: 'Ohm\'s Law Forms',
                    mainFormula: 'v = iR',
                    formulaBoxes: [
                      { formula: 'i = v/R', description: 'Solve for current', highlight: false },
                      { formula: 'R = v/i', description: 'Solve for resistance', highlight: false },
                      { formula: 'p = i²R = v²/R', description: 'Power dissipation', highlight: true }
                    ],
                    explanation: 'Memorize all three forms - you\'ll use them constantly!'
                  }
                ]
              }
            ]
          },
          {
            id: 'eee202-ch1-t2',
            number: '1.2',
            title: 'Kirchhoff\'s Laws',
            lessons: [
              {
                id: 'eee202-ch1-t2-l1',
                title: 'KCL and KVL',
                duration: '22 min',
                type: 'lesson',
                content: `## Kirchhoff's Laws

These two laws, combined with Ohm's law, allow us to analyze any linear circuit.

**KIRCHHOFF'S CURRENT LAW (KCL)**
The algebraic sum of currents entering a node equals zero.

Σi = 0 (at any node)

Equivalently: currents entering = currents leaving

**Why KCL Works**
• Based on conservation of charge
• Charge cannot accumulate at a node
• What flows in must flow out

**KIRCHHOFF'S VOLTAGE LAW (KVL)**
The algebraic sum of voltages around any closed loop equals zero.

Σv = 0 (around any loop)

**How to Apply KVL**
1. Choose a starting node
2. Travel around the loop in one direction
3. Voltage rises are positive, drops are negative (or vice versa, be consistent)
4. Return to starting node; sum must equal zero

**Why KVL Works**
• Based on conservation of energy
• A charge gains as much energy as it loses around a complete loop
• No net energy gain/loss in a complete path

**EXAMPLE: Simple Circuit**
For a series circuit with voltage source V and resistors R₁, R₂:
• KVL: -V + V₁ + V₂ = 0
• So: V = V₁ + V₂ = iR₁ + iR₂ = i(R₁ + R₂)`,
                keyPoints: [
                  'KCL: Σi = 0 at any node (conservation of charge)',
                  'KVL: Σv = 0 around any loop (conservation of energy)',
                  'Sign convention must be consistent',
                  'These laws work for any circuit, linear or nonlinear'
                ],
                visualExamples: [
                  {
                    title: 'Kirchhoff\'s Laws',
                    mainFormula: 'KCL: Σi = 0    KVL: Σv = 0',
                    formulaBoxes: [
                      { formula: 'i₁ + i₂ + i₃ = 0', description: 'KCL at a node with 3 branches', highlight: true },
                      { formula: '-V + V₁ + V₂ = 0', description: 'KVL around a simple loop', highlight: true }
                    ],
                    explanation: 'These two laws plus Ohm\'s law can solve any linear circuit.'
                  }
                ],
                flashcards: [
                  { id: 'eee-fc4', front: 'What is Kirchhoff\'s Current Law?', back: 'The sum of currents entering a node equals zero. Based on conservation of charge.', hint: 'KCL - Node equation' },
                  { id: 'eee-fc5', front: 'What is Kirchhoff\'s Voltage Law?', back: 'The sum of voltages around any closed loop equals zero. Based on conservation of energy.', hint: 'KVL - Loop equation' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'eee202-ch2',
        number: 2,
        title: 'Network Theorems',
        duration: '5hr',
        topics: [
          {
            id: 'eee202-ch2-t1',
            number: '2.1',
            title: 'Series and Parallel Circuits',
            lessons: [
              {
                id: 'eee202-ch2-t1-l1',
                title: 'Series and Parallel Resistors',
                duration: '18 min',
                type: 'lesson',
                content: `## Series and Parallel Combinations

Understanding these combinations simplifies complex circuit analysis.

**SERIES RESISTORS**
• Same current flows through all resistors
• Voltages add: V = V₁ + V₂ + ... + Vₙ
• Equivalent resistance: Req = R₁ + R₂ + ... + Rₙ
• Larger resistance dominates

**PARALLEL RESISTORS**
• Same voltage across all resistors
• Currents add: I = I₁ + I₂ + ... + Iₙ
• Equivalent resistance: 1/Req = 1/R₁ + 1/R₂ + ... + 1/Rₙ
• Smaller resistance dominates

**SPECIAL CASE: TWO PARALLEL RESISTORS**
Req = (R₁ × R₂)/(R₁ + R₂)

Also known as "product over sum"

**VOLTAGE DIVIDER**
For resistors R₁ and R₂ in series:
V₂ = V × R₂/(R₁ + R₂)

The voltage divides proportionally to resistance.

**CURRENT DIVIDER**
For resistors R₁ and R₂ in parallel:
i₁ = i × R₂/(R₁ + R₂)

Note: Current through R₁ depends on R₂ (not R₁)!`,
                keyPoints: [
                  'Series: Req = R₁ + R₂ (add resistances)',
                  'Parallel: 1/Req = 1/R₁ + 1/R₂ (add conductances)',
                  'Voltage divider: V₂ = V × R₂/(R₁+R₂)',
                  'Current divider: i₁ = i × R₂/(R₁+R₂)'
                ],
                visualExamples: [
                  {
                    title: 'Resistor Combinations',
                    mainFormula: 'Series: Req = R₁ + R₂',
                    formulaBoxes: [
                      { formula: 'Parallel: Req = R₁R₂/(R₁+R₂)', description: 'Product over sum', highlight: true },
                      { formula: 'Voltage divider: V₂ = V·R₂/(R₁+R₂)', description: 'Voltage splits by resistance ratio', highlight: true },
                      { formula: 'Current divider: i₁ = i·R₂/(R₁+R₂)', description: 'Current splits inversely', highlight: true }
                    ]
                  }
                ]
              }
            ]
          },
          {
            id: 'eee202-ch2-t2',
            number: '2.2',
            title: 'Thevenin and Norton Equivalents',
            lessons: [
              {
                id: 'eee202-ch2-t2-l1',
                title: 'Thevenin\'s Theorem',
                duration: '25 min',
                type: 'lesson',
                content: `## Thevenin's Theorem

Any linear circuit can be replaced by an equivalent circuit with a voltage source in series with a resistor.

**THEVENIN EQUIVALENT**
• Vth: Open-circuit voltage at terminals
• Rth: Resistance seen from terminals with sources killed

**FINDING Vth**
1. Remove the load from the circuit
2. Find the open-circuit voltage across the terminals
3. This is Vth

**FINDING Rth**
Method 1: Source Killing
1. Turn off all independent sources
   • Voltage sources → short circuit
   • Current sources → open circuit
2. Calculate resistance looking into terminals

Method 2: Test Source
1. Apply a test voltage Vtest (or current Itest)
2. Calculate resulting current (or voltage)
3. Rth = Vtest/Itest

**NORTON EQUIVALENT**
• Norton current: IN = Vth/Rth
• Norton resistance: RN = Rth
• Thevenin and Norton are source transformations

**WHEN TO USE THEVENIN/NORTON**
• Analyzing different loads on the same circuit
• Simplifying complex circuits
• Maximum power transfer analysis`,
                keyPoints: [
                  'Vth = open-circuit voltage at terminals',
                  'Rth = resistance with sources killed',
                  'Norton: IN = Vth/Rth, same Rth',
                  'Kill voltage sources → short; current sources → open'
                ],
                visualExamples: [
                  {
                    title: 'Thevenin Equivalent',
                    mainFormula: 'Vth in series with Rth',
                    formulaBoxes: [
                      { formula: 'Vth = Voc (open-circuit voltage)', description: 'Remove load, find voltage', highlight: true },
                      { formula: 'Rth = Vth/IN = Voc/Isc', description: 'Alternative method', highlight: false },
                      { formula: 'IN = Vth/Rth', description: 'Norton equivalent current', highlight: true }
                    ],
                    explanation: 'Thevenin and Norton are equivalent - choose based on what simplifies analysis.'
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  
  // ==================== EEE 304 - Signals & Systems ====================
  {
    id: 'eee304',
    title: 'Signals and Systems',
    code: 'EEE 304',
    subject: 'eee',
    description: 'Continuous and discrete-time signals and systems, convolution, Fourier analysis, Laplace and Z transforms',
    chapters: [
      {
        id: 'eee304-ch1',
        number: 1,
        title: 'Signals and Systems Fundamentals',
        duration: '4hr',
        topics: [
          {
            id: 'eee304-ch1-t1',
            number: '1.1',
            title: 'Signal Classification',
            lessons: [
              {
                id: 'eee304-ch1-t1-l1',
                title: 'Types of Signals',
                duration: '20 min',
                type: 'lesson',
                content: `## Signal Classifications

Signals carry information and can be classified in many ways.

**CONTINUOUS vs DISCRETE TIME**
• Continuous-time: defined for all time t
• Discrete-time: defined only at integer values n

**ANALOG vs DIGITAL**
• Analog: continuous amplitude values
• Digital: quantized amplitude values

**PERIODIC vs APERIODIC**
• Periodic: x(t) = x(t + T) for all t
• T is the fundamental period
• f = 1/T is the fundamental frequency
• ω = 2πf is the angular frequency

**EVEN vs ODD**
• Even: x(-t) = x(t)
• Odd: x(-t) = -x(t)
• Any signal can be decomposed:
  ○ xe(t) = ½[x(t) + x(-t)]
  ○ xo(t) = ½[x(t) - x(-t)]

**ENERGY vs POWER SIGNALS**
• Energy signal: E = ∫|x(t)|² dt < ∞
• Power signal: P = lim(1/T)∫|x(t)|² dt < ∞
• A signal is either energy or power, not both

**DETERMINISTIC vs RANDOM**
• Deterministic: exactly predictable
• Random: described by probability`,
                keyPoints: [
                  'Periodic: x(t) = x(t + T) for fundamental period T',
                  'Even: x(-t) = x(t); Odd: x(-t) = -x(t)',
                  'Energy signal: finite total energy',
                  'Power signal: finite average power'
                ],
                flashcards: [
                  { id: 'sig-fc1', front: 'What is the condition for a periodic signal?', back: 'x(t) = x(t + T) for all t, where T is the fundamental period', hint: 'The pattern repeats' },
                  { id: 'sig-fc2', front: 'How do you decompose a signal into even and odd parts?', back: 'Even: xe(t) = ½[x(t) + x(-t)], Odd: xo(t) = ½[x(t) - x(-t)]', hint: 'Average the signal with its time-reversed version' }
                ]
              }
            ]
          },
          {
            id: 'eee304-ch1-t2',
            number: '1.2',
            title: 'Basic Signals',
            lessons: [
              {
                id: 'eee304-ch1-t2-l1',
                title: 'Unit Step, Impulse, and Exponentials',
                duration: '25 min',
                type: 'lesson',
                content: `## Fundamental Signals

These building blocks are used to construct and analyze all other signals.

**UNIT STEP FUNCTION u(t)**
• u(t) = 0 for t < 0
• u(t) = 1 for t > 0
• Undefined or 0.5 at t = 0

Used to "turn on" signals at t = 0

**UNIT IMPULSE (DELTA) FUNCTION δ(t)**
• δ(t) = 0 for t ≠ 0
• ∫δ(t)dt = 1
• δ(t) = du(t)/dt

**SIFTING PROPERTY**
∫f(t)δ(t-t₀)dt = f(t₀)

The impulse "sifts out" the value of f at t₀

**COMPLEX EXPONENTIAL**
x(t) = est where s = σ + jω

• σ > 0: growing exponential
• σ < 0: decaying exponential
• σ = 0: pure sinusoid

**EULER'S FORMULA**
ejωt = cos(ωt) + j sin(ωt)

This connects exponentials to sinusoids and is fundamental to Fourier analysis.

**SINUSOIDAL SIGNALS**
x(t) = A cos(ωt + φ)
• A: amplitude
• ω: angular frequency (rad/s)
• φ: phase (radians)
• f = ω/(2π): frequency (Hz)`,
                keyPoints: [
                  'Unit step: u(t) = 1 for t ≥ 0, else 0',
                  'Impulse: δ(t) = derivative of step, area = 1',
                  'Sifting: ∫f(t)δ(t-t₀)dt = f(t₀)',
                  'Euler: ejωt = cos(ωt) + j sin(ωt)'
                ],
                visualExamples: [
                  {
                    title: 'Fundamental Signals',
                    mainFormula: 'ejωt = cos(ωt) + j sin(ωt)',
                    formulaBoxes: [
                      { formula: 'u(t) = 1 for t ≥ 0', description: 'Unit step function', highlight: true },
                      { formula: '∫δ(t)dt = 1', description: 'Impulse has unit area', highlight: true },
                      { formula: 'δ(t) = du(t)/dt', description: 'Relationship between step and impulse', highlight: false }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'eee304-ch2',
        number: 2,
        title: 'Fourier Analysis',
        duration: '6hr',
        topics: [
          {
            id: 'eee304-ch2-t1',
            number: '2.1',
            title: 'Fourier Series',
            lessons: [
              {
                id: 'eee304-ch2-t1-l1',
                title: 'Fourier Series Representation',
                duration: '30 min',
                type: 'lesson',
                content: `## Fourier Series

Any periodic signal can be represented as a sum of sinusoids.

**EXPONENTIAL FOURIER SERIES**
x(t) = Σ cₙ ejnω₀t (sum from n = -∞ to ∞)

where ω₀ = 2π/T is the fundamental frequency

**FOURIER COEFFICIENTS**
cₙ = (1/T) ∫ x(t) e-jnω₀t dt (integral over one period)

**PROPERTIES OF cₙ**
• c₀ = average value (DC component)
• For real signals: c₋ₙ = cₙ* (complex conjugate)
• Magnitude spectrum: |cₙ| vs n
• Phase spectrum: ∠cₙ vs n

**TRIGONOMETRIC FORM**
x(t) = a₀ + Σ[aₙcos(nω₀t) + bₙsin(nω₀t)]

where:
• a₀ = c₀ = average value
• aₙ = 2Re{cₙ}
• bₙ = -2Im{cₙ}

**PARSEVAL'S THEOREM**
Average power = Σ|cₙ|²

The power in time domain equals power in frequency domain.

**CONVERGENCE**
Fourier series converges if:
• Dirichlet conditions are satisfied
• Gibbs phenomenon at discontinuities`,
                keyPoints: [
                  'Fourier series: periodic signals → sum of harmonics',
                  'cₙ = (1/T)∫x(t)e^(-jnω₀t)dt',
                  'c₀ = DC (average) component',
                  'Parseval: Power = Σ|cₙ|²'
                ],
                visualExamples: [
                  {
                    title: 'Fourier Series',
                    mainFormula: 'x(t) = Σ cₙ ejnω₀t',
                    formulaBoxes: [
                      { formula: 'cₙ = (1/T)∫x(t)e^(-jnω₀t)dt', description: 'Analysis equation', highlight: true },
                      { formula: 'ω₀ = 2π/T', description: 'Fundamental frequency', highlight: false },
                      { formula: 'Power = Σ|cₙ|²', description: 'Parseval\'s theorem', highlight: true }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
