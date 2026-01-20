import { Course } from '@/types/course';

// Science courses: Physics, Chemistry, Biology for ASU Engineering
export const scienceCourses: Course[] = [
  // ==================== PHY 122 - Electricity and Magnetism ====================
  {
    id: 'phy122',
    title: 'Physics II: Electricity & Magnetism',
    code: 'PHY 122',
    subject: 'physics',
    description: 'Electric forces, fields, potential, circuits, magnetism, electromagnetic induction, waves',
    chapters: [
      {
        id: 'phy122-ch1',
        number: 1,
        title: 'Electric Fields and Forces',
        duration: '5hr',
        topics: [
          {
            id: 'phy122-ch1-t1',
            number: '1.1',
            title: 'Coulomb\'s Law and Electric Field',
            lessons: [
              {
                id: 'phy122-ch1-t1-l1',
                title: 'Electric Charge and Coulomb\'s Law',
                duration: '18 min',
                type: 'lesson',
                content: "Electric charge is a fundamental property of matter that causes electromagnetic interactions.\n\n**PROPERTIES OF CHARGE**\n• Two types: positive (+) and negative (-)\n• Like charges repel, opposite charges attract\n• Charge is quantized: q = ne, where e = 1.602 × 10⁻¹⁹ C\n• Charge is conserved: total charge in isolated system is constant\n\n**COULOMB'S LAW**\nForce between two point charges:\n\nF = k |q₁||q₂|/r²\n\nwhere:\n• k = 8.99 × 10⁹ N·m²/C² = 1/(4πε₀)\n• ε₀ = 8.85 × 10⁻¹² C²/(N·m²) (permittivity of free space)\n• r = distance between charges\n\n**VECTOR FORM**\nF₁₂ = kq₁q₂/r² · r̂₁₂\n\nwhere r̂₁₂ points from q₁ to q₂.\n• Positive F: repulsion (same signs)\n• Negative F: attraction (opposite signs)\n\n**SUPERPOSITION PRINCIPLE**\nNet force on a charge = vector sum of individual forces:\nF_net = F₁ + F₂ + F₃ + ...\n\n**EXAMPLE**\nTwo charges: q₁ = +3 μC at origin, q₂ = -2 μC at x = 0.5 m\nForce on q₂:\nF = k|q₁||q₂|/r² = (8.99×10⁹)(3×10⁻⁶)(2×10⁻⁶)/(0.5)²\nF = 0.216 N (attractive, toward q₁, so -x direction)\n\n**COMPARISON WITH GRAVITY**\n• Both inverse-square laws\n• Gravity always attractive; electric force can be repulsive\n• Electric force much stronger (ratio ~10³⁶ for electron-proton)",
                keyPoints: [
                  'Coulomb\'s Law: F = kq₁q₂/r²',
                  'k = 8.99 × 10⁹ N·m²/C²',
                  'Like charges repel, opposites attract',
                  'Superposition: vector sum of forces'
                ],
                tips: ['Always use absolute values for magnitude, then determine direction by sign of charges.'],
                visualExamples: [
                  {
                    title: 'Coulomb\'s Law',
                    mainFormula: 'F = k|q₁||q₂|/r²',
                    formulaBoxes: [
                      { formula: 'k = 8.99 × 10⁹ N·m²/C²', description: 'Coulomb\'s constant', highlight: true },
                      { formula: 'k = 1/(4πε₀)', description: 'Alternative form', highlight: false },
                      { formula: 'e = 1.602 × 10⁻¹⁹ C', description: 'Elementary charge', highlight: true }
                    ],
                    explanation: 'The force is proportional to product of charges and inversely proportional to distance squared.'
                  }
                ],
                flashcards: [
                  { id: 'phy122-fc1', front: 'What is Coulomb\'s constant k?', back: 'k = 8.99 × 10⁹ N·m²/C² = 1/(4πε₀). This constant relates electric force to charge and distance in Coulomb\'s law F = kq₁q₂/r².', hint: 'About 9 × 10⁹' },
                  { id: 'phy122-fc2', front: 'What is the elementary charge e?', back: 'e = 1.602 × 10⁻¹⁹ C. This is the magnitude of charge on an electron (negative) or proton (positive). All observable charge is a multiple of e.', hint: 'Charge of an electron' }
                ]
              },
              {
                id: 'phy122-ch1-t1-l2',
                title: 'Electric Field',
                duration: '20 min',
                type: 'lesson',
                content: "The electric field E describes the force a test charge would experience at each point in space.\n\n**DEFINITION**\nE = F/q₀ (force per unit positive test charge)\n\nUnits: N/C = V/m\n\n**FIELD OF A POINT CHARGE**\nE = kQ/r² · r̂\n\nPoints away from positive Q, toward negative Q.\nMagnitude: |E| = k|Q|/r²\n\n**ELECTRIC FIELD LINES**\n• Start on positive charges, end on negative\n• Never cross\n• Density indicates field strength\n• Tangent gives field direction\n\n**SUPERPOSITION**\nE_net = E₁ + E₂ + E₃ + ...\n\n**FIELD DUE TO CONTINUOUS CHARGE DISTRIBUTIONS**\ndE = k dq/r² · r̂\nE = ∫ dE\n\n**IMPORTANT CONFIGURATIONS**\n\n**Infinite line charge (λ = charge/length):**\nE = λ/(2πε₀r) = 2kλ/r\nPerpendicular to line, away from + charge\n\n**Infinite plane (σ = charge/area):**\nE = σ/(2ε₀)\nPerpendicular to plane, uniform everywhere\n\n**Parallel plate capacitor:**\nBetween plates: E = σ/ε₀ = V/d\nOutside: E = 0\n\n**FORCE ON A CHARGE**\nF = qE\nPositive charge: force in direction of E\nNegative charge: force opposite to E",
                keyPoints: [
                  'E = F/q₀ (force per unit charge)',
                  'Point charge: E = kQ/r²',
                  'Field lines: + to -, density = strength',
                  'F = qE gives force on charge in field'
                ]
              }
            ]
          },
          {
            id: 'phy122-ch1-t2',
            number: '1.2',
            title: 'Gauss\'s Law',
            lessons: [
              {
                id: 'phy122-ch1-t2-l1',
                title: 'Electric Flux and Gauss\'s Law',
                duration: '22 min',
                type: 'lesson',
                content: "Gauss's law relates electric flux through a closed surface to enclosed charge.\n\n**ELECTRIC FLUX**\nΦ_E = E · A = EA cos θ (uniform field, flat surface)\n\nΦ_E = ∫ E · dA (general case)\n\n• Φ > 0: net field pointing out\n• Φ < 0: net field pointing in\n\n**GAUSS'S LAW**\n∮ E · dA = Q_enc/ε₀\n\nThe total electric flux through any closed surface equals the enclosed charge divided by ε₀.\n\n**GAUSSIAN SURFACES**\nChoose surfaces with high symmetry where E is:\n• Constant in magnitude\n• Either parallel or perpendicular to surface\n\n**SPHERICAL SYMMETRY (point charge, sphere)**\nGaussian surface: concentric sphere, radius r\n∮ E · dA = E(4πr²) = Q_enc/ε₀\nE = Q_enc/(4πε₀r²) = kQ_enc/r²\n\n**CYLINDRICAL SYMMETRY (line charge)**\nGaussian surface: coaxial cylinder, radius r, length L\n∮ E · dA = E(2πrL) = λL/ε₀\nE = λ/(2πε₀r)\n\n**PLANAR SYMMETRY (infinite plane)**\nGaussian surface: cylinder (\"pillbox\") perpendicular to plane\n∮ E · dA = 2EA = σA/ε₀\nE = σ/(2ε₀)\n\n**CONDUCTORS IN EQUILIBRIUM**\n• E = 0 inside conductor\n• Excess charge resides on surface\n• E at surface is perpendicular: E = σ/ε₀\n• Electric potential is constant throughout",
                keyPoints: [
                  'Φ_E = ∫E·dA (electric flux)',
                  'Gauss: ∮E·dA = Q_enc/ε₀',
                  'Use symmetry to simplify',
                  'E = 0 inside conductors'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy122-ch2',
        number: 2,
        title: 'Electric Potential and Capacitance',
        duration: '4hr',
        topics: [
          {
            id: 'phy122-ch2-t1',
            number: '2.1',
            title: 'Electric Potential',
            lessons: [
              {
                id: 'phy122-ch2-t1-l1',
                title: 'Potential and Potential Energy',
                duration: '20 min',
                type: 'lesson',
                content: "Electric potential V is potential energy per unit charge.\n\n**DEFINITIONS**\nPotential energy: U = qV\nPotential: V = U/q (energy per unit charge)\n\nUnits: Volt (V) = Joule/Coulomb\n\n**POTENTIAL DIFFERENCE**\nΔV = V_B - V_A = -∫_A^B E · dl\n\nWork by electric force: W = q(V_A - V_B) = -qΔV\n\n**POINT CHARGE**\nV = kQ/r (zero at infinity)\n\n**SUPERPOSITION**\nV_total = V₁ + V₂ + V₃ + ... (scalar addition!)\n\n**RELATIONSHIP TO FIELD**\nE = -∇V = -dV/dx (in 1D)\n\nE points from high V to low V.\n\n**EQUIPOTENTIAL SURFACES**\n• Surfaces where V is constant\n• E is perpendicular to equipotentials\n• No work done moving along equipotential\n• Conductors are equipotentials\n\n**ENERGY CONSIDERATIONS**\n• ΔU = qΔV\n• Positive charge moves toward lower V (like a ball rolling downhill)\n• Negative charge moves toward higher V\n\n**ELECTRON-VOLT (eV)**\n1 eV = 1.602 × 10⁻¹⁹ J\nEnergy gained by electron through 1 V potential difference.\n\n**EXAMPLE**\nTwo charges: +2 μC at origin, -3 μC at x = 4 m\nPotential at x = 2 m:\nV = k(2×10⁻⁶)/2 + k(-3×10⁻⁶)/2\n= 8.99×10⁹ × (10⁻⁶ - 1.5×10⁻⁶)\n= -4495 V",
                keyPoints: [
                  'V = U/q (energy per unit charge)',
                  'Point charge: V = kQ/r',
                  'ΔV = -∫E·dl',
                  'E = -∇V (field points downhill)'
                ],
                flashcards: [
                  { id: 'phy122-pot-fc1', front: 'How are electric field E and potential V related?', back: 'E = -∇V = -dV/dr (in 1D: E = -dV/dx). The electric field points in the direction of decreasing potential. Magnitude equals the rate of change of V with position.', hint: 'Gradient relationship' },
                  { id: 'phy122-pot-fc2', front: 'What is an electron-volt (eV)?', back: '1 eV = 1.602 × 10⁻¹⁹ J. It\'s the kinetic energy gained by an electron accelerated through a potential difference of 1 volt. Useful for atomic/nuclear scales.', hint: 'Energy of electron through 1 V' }
                ]
              }
            ]
          },
          {
            id: 'phy122-ch2-t2',
            number: '2.2',
            title: 'Capacitors',
            lessons: [
              {
                id: 'phy122-ch2-t2-l1',
                title: 'Capacitance and Energy Storage',
                duration: '18 min',
                type: 'lesson',
                content: "A capacitor stores charge and energy in an electric field.\n\n**CAPACITANCE**\nC = Q/V\n\nUnits: Farad (F) = Coulomb/Volt\n\n**PARALLEL PLATE CAPACITOR**\nC = ε₀A/d\n\n• A = plate area\n• d = separation\n• ε₀ = 8.85 × 10⁻¹² F/m\n\n**WITH DIELECTRIC**\nC = κε₀A/d = κC₀\n\nκ = dielectric constant (κ > 1)\n• Increases capacitance\n• Reduces electric field\n• Increases breakdown voltage\n\n**ENERGY STORED**\nU = ½CV² = ½QV = Q²/(2C)\n\n**ENERGY DENSITY**\nu = ½ε₀E²  (energy per unit volume)\n\n**CAPACITORS IN CIRCUITS**\n\n**Series (same Q, voltages add):**\n1/C_eq = 1/C₁ + 1/C₂ + 1/C₃ + ...\n\n**Parallel (same V, charges add):**\nC_eq = C₁ + C₂ + C₃ + ...\n\n**CHARGING A CAPACITOR**\nThrough resistor R:\nQ(t) = Q_max(1 - e^(-t/RC))\nI(t) = (V/R)e^(-t/RC)\n\nTime constant τ = RC\n• At t = τ: Q = 0.63 Q_max\n• At t = 5τ: Q ≈ 0.99 Q_max (essentially full)",
                keyPoints: [
                  'C = Q/V; parallel plate: C = ε₀A/d',
                  'Dielectric: C = κC₀',
                  'Energy: U = ½CV² = ½QV',
                  'Series: 1/C_eq = Σ(1/C); Parallel: C_eq = ΣC'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy122-ch3',
        number: 3,
        title: 'DC Circuits',
        duration: '4hr',
        topics: [
          {
            id: 'phy122-ch3-t1',
            number: '3.1',
            title: 'Current, Resistance, and Ohm\'s Law',
            lessons: [
              {
                id: 'phy122-ch3-t1-l1',
                title: 'Electric Current and Resistance',
                duration: '18 min',
                type: 'lesson',
                content: "**ELECTRIC CURRENT**\nI = dQ/dt = charge per unit time\n\nUnits: Ampere (A) = Coulomb/second\n\nConventional current: direction positive charges would flow.\n\n**CURRENT DENSITY**\nJ = I/A = nqv_d\n\n• n = charge carrier density\n• q = charge per carrier\n• v_d = drift velocity\n\n**OHM'S LAW**\nV = IR\n\n• V = voltage across resistor\n• I = current through resistor\n• R = resistance (in Ohms, Ω)\n\n**RESISTANCE**\nR = ρL/A\n\n• ρ = resistivity (material property)\n• L = length\n• A = cross-sectional area\n\nLonger, thinner wires have more resistance.\n\n**TEMPERATURE DEPENDENCE**\nρ(T) = ρ₀[1 + α(T - T₀)]\n\nα = temperature coefficient of resistivity\n• Metals: α > 0 (resistance increases with T)\n• Semiconductors: α < 0 (resistance decreases with T)\n\n**POWER**\nP = IV = I²R = V²/R\n\nEnergy dissipated per unit time.\n\n**RESISTORS IN CIRCUITS**\n\n**Series (same I, voltages add):**\nR_eq = R₁ + R₂ + R₃ + ...\n\n**Parallel (same V, currents add):**\n1/R_eq = 1/R₁ + 1/R₂ + 1/R₃ + ...",
                keyPoints: [
                  'I = dQ/dt; V = IR (Ohm\'s law)',
                  'R = ρL/A',
                  'P = IV = I²R = V²/R',
                  'Series: R_eq = ΣR; Parallel: 1/R_eq = Σ(1/R)'
                ]
              },
              {
                id: 'phy122-ch3-t1-l2',
                title: 'Kirchhoff\'s Rules',
                duration: '20 min',
                type: 'lesson',
                content: "Kirchhoff's rules solve complex circuits with multiple loops and branches.\n\n**JUNCTION RULE (KCL)**\nΣI_in = ΣI_out\n\nCharge is conserved: currents entering a junction equal currents leaving.\n\n**LOOP RULE (KVL)**\nΣV = 0 (around any closed loop)\n\nEnergy is conserved: sum of voltage changes around any closed loop is zero.\n\n**SIGN CONVENTIONS**\n• Battery: + if traversing from - to + (gain)\n• Resistor: - if traversing in direction of current (drop)\n\n**PROCEDURE**\n1. Label currents with assumed directions\n2. Apply junction rule at each node\n3. Apply loop rule to independent loops\n4. Solve system of equations\n5. Negative current means opposite to assumed direction\n\n**EXAMPLE: Two-Loop Circuit**\nLoop 1: ε₁ - I₁R₁ - (I₁-I₂)R₃ = 0\nLoop 2: ε₂ - I₂R₂ - (I₂-I₁)R₃ = 0\n\nSolve for I₁ and I₂.\n\n**RC CIRCUITS**\nCharging: V_C(t) = ε(1 - e^(-t/RC))\nDischarging: V_C(t) = V₀e^(-t/RC)\n\nTime constant τ = RC\n• Time for voltage to change by factor of e\n• At t = 5τ, process essentially complete\n\n**AMMETER AND VOLTMETER**\n• Ammeter: in series, ideally R = 0\n• Voltmeter: in parallel, ideally R = ∞",
                keyPoints: [
                  'Junction: ΣI_in = ΣI_out',
                  'Loop: ΣV = 0',
                  'RC time constant: τ = RC',
                  'Charging: V = ε(1 - e^(-t/τ))'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy122-ch4',
        number: 4,
        title: 'Magnetism',
        duration: '5hr',
        topics: [
          {
            id: 'phy122-ch4-t1',
            number: '4.1',
            title: 'Magnetic Fields and Forces',
            lessons: [
              {
                id: 'phy122-ch4-t1-l1',
                title: 'Magnetic Force on Moving Charges',
                duration: '18 min',
                type: 'lesson',
                content: "Magnetic fields exert forces on moving charges and currents.\n\n**MAGNETIC FORCE ON A CHARGE**\nF = qv × B\n\nMagnitude: F = qvB sin θ\nDirection: right-hand rule (v → B, thumb = F for +q)\n\n**KEY PROPERTIES**\n• Force perpendicular to both v and B\n• No work done (F ⊥ v always)\n• Speed unchanged, direction changes\n• Charge moves in circle or helix\n\n**CIRCULAR MOTION**\nCharge in uniform B moves in circle:\nqvB = mv²/r\n\nRadius: r = mv/(qB)\nPeriod: T = 2πm/(qB)\nFrequency: f = qB/(2πm) (cyclotron frequency)\n\n**APPLICATIONS**\n• Mass spectrometer: separate ions by m/q\n• Cyclotron: accelerate particles\n• Magnetic confinement (fusion)\n\n**FORCE ON A CURRENT-CARRYING WIRE**\nF = IL × B\n\nMagnitude: F = ILB sin θ\n\nFor straight wire in uniform field: F = ILB\n\n**TORQUE ON A CURRENT LOOP**\nτ = μ × B\n\nMagnetic moment: μ = NIA (N turns, area A)\nMagnitude: τ = NIAB sin θ\n\nLoop tends to align μ with B.\n\n**HALL EFFECT**\nCurrent in magnetic field → transverse voltage:\nV_H = IB/(nqt)\n\n• Determines sign of charge carriers\n• Measures B, n, or I",
                keyPoints: [
                  'F = qv × B (Lorentz force)',
                  'Circular motion: r = mv/(qB)',
                  'Wire: F = IL × B',
                  'Loop: τ = μ × B, μ = NIA'
                ],
                flashcards: [
                  { id: 'phy122-mag-fc1', front: 'What is the magnetic force on a moving charge?', back: 'F = qv × B. Magnitude F = qvB sin θ, direction from right-hand rule (fingers point v, curl toward B, thumb = F for positive charge). Force is always perpendicular to velocity, so no work is done.', hint: 'Cross product of velocity and field' },
                  { id: 'phy122-mag-fc2', front: 'What is the radius of circular motion for a charge in a magnetic field?', back: 'r = mv/(qB). Derived from setting magnetic force equal to centripetal force: qvB = mv²/r. Heavier or faster particles have larger orbits; stronger fields or more charge give smaller orbits.', hint: 'Balance qvB = mv²/r' }
                ]
              }
            ]
          },
          {
            id: 'phy122-ch4-t2',
            number: '4.2',
            title: 'Sources of Magnetic Fields',
            lessons: [
              {
                id: 'phy122-ch4-t2-l1',
                title: 'Biot-Savart Law and Ampère\'s Law',
                duration: '22 min',
                type: 'lesson',
                content: "Currents create magnetic fields.\n\n**BIOT-SAVART LAW**\ndB = (μ₀/4π) · (I dl × r̂)/r²\n\nμ₀ = 4π × 10⁻⁷ T·m/A (permeability of free space)\n\n**LONG STRAIGHT WIRE**\nB = μ₀I/(2πr)\n\nCircular field lines around wire, direction by right-hand rule.\n\n**CIRCULAR LOOP (at center)**\nB = μ₀I/(2R)\n\nField along axis of loop.\n\n**SOLENOID (inside, ideal)**\nB = μ₀nI = μ₀NI/L\n\n• n = N/L = turns per unit length\n• Uniform field inside, nearly zero outside\n\n**AMPÈRE'S LAW**\n∮ B · dl = μ₀I_enc\n\nLine integral of B around closed path equals μ₀ times enclosed current.\n\nUse with high symmetry:\n• Long wire: circular path\n• Solenoid: rectangular path\n• Toroid: circular path inside\n\n**TOROID**\nB = μ₀NI/(2πr) (inside)\nB = 0 (outside)\n\n**FORCE BETWEEN PARALLEL WIRES**\nF/L = μ₀I₁I₂/(2πd)\n\n• Same direction currents: attract\n• Opposite direction currents: repel\n\nThis defines the Ampere!\n\n**MAGNETIC MATERIALS**\n• Diamagnetic: weakly repelled (μ < μ₀)\n• Paramagnetic: weakly attracted (μ > μ₀)\n• Ferromagnetic: strongly attracted, permanent magnets (μ >> μ₀)",
                keyPoints: [
                  'Biot-Savart: dB = (μ₀/4π)(I dl × r̂)/r²',
                  'Wire: B = μ₀I/(2πr)',
                  'Solenoid: B = μ₀nI',
                  'Ampère: ∮B·dl = μ₀I_enc'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'phy122-ch5',
        number: 5,
        title: 'Electromagnetic Induction',
        duration: '4hr',
        topics: [
          {
            id: 'phy122-ch5-t1',
            number: '5.1',
            title: 'Faraday\'s Law',
            lessons: [
              {
                id: 'phy122-ch5-t1-l1',
                title: 'Faraday\'s Law and Lenz\'s Law',
                duration: '20 min',
                type: 'lesson',
                content: "Changing magnetic flux induces an electromotive force (EMF).\n\n**MAGNETIC FLUX**\nΦ_B = B · A = BA cos θ\n\nFor non-uniform field: Φ_B = ∫ B · dA\n\n**FARADAY'S LAW**\nε = -dΦ_B/dt\n\nInduced EMF equals negative rate of change of flux.\n\nFor N turns: ε = -N · dΦ_B/dt\n\n**LENZ'S LAW**\nThe induced current opposes the change that caused it.\n\nThe minus sign in Faraday's law!\n\n**WAYS TO CHANGE FLUX**\n• Change B magnitude\n• Change area A\n• Change angle θ\n• Move through non-uniform field\n\n**MOTIONAL EMF**\nConductor moving through field:\nε = BLv (rod of length L moving at v perpendicular to B)\n\nFrom Lorentz force: F = qv × B separates charges.\n\n**GENERATORS AND MOTORS**\nRotating coil in magnetic field:\nε = NBAω sin(ωt) = ε₀ sin(ωt)\n\nPeak EMF: ε₀ = NBAω\n\n**EDDY CURRENTS**\nInduced currents in bulk conductors:\n• Cause heating (induction stoves)\n• Create braking force (electromagnetic brakes)\n• Reduced by laminating cores\n\n**INDUCTANCE**\nε = -L(dI/dt)\n\nL = inductance (Henrys)\n\nSolenoid: L = μ₀n²V = μ₀N²A/l",
                keyPoints: [
                  'Φ_B = BA cos θ (magnetic flux)',
                  'Faraday: ε = -N(dΦ/dt)',
                  'Lenz: induced current opposes change',
                  'Generator: ε = NBAω sin(ωt)'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== CHM 116 - General Chemistry II ====================
  {
    id: 'chm116',
    title: 'General Chemistry II',
    code: 'CHM 116',
    subject: 'chemistry',
    description: 'Chemical kinetics, equilibrium, acids and bases, thermodynamics, electrochemistry',
    chapters: [
      {
        id: 'chm116-ch1',
        number: 1,
        title: 'Chemical Kinetics',
        duration: '4hr',
        topics: [
          {
            id: 'chm116-ch1-t1',
            number: '1.1',
            title: 'Reaction Rates',
            lessons: [
              {
                id: 'chm116-ch1-t1-l1',
                title: 'Rate Laws and Reaction Order',
                duration: '20 min',
                type: 'lesson',
                content: "Chemical kinetics studies how fast reactions occur.\n\n**REACTION RATE**\nFor aA + bB → cC + dD:\n\nRate = -(1/a)(d[A]/dt) = -(1/b)(d[B]/dt) = (1/c)(d[C]/dt) = (1/d)(d[D]/dt)\n\n**RATE LAW**\nRate = k[A]^m[B]^n\n\n• k = rate constant\n• m, n = reaction orders (determined experimentally)\n• Overall order = m + n\n\n**DETERMINING ORDER**\nFrom experimental data:\n• If doubling [A] doubles rate: first order in A\n• If doubling [A] quadruples rate: second order in A\n• If doubling [A] doesn't change rate: zero order in A\n\n**INTEGRATED RATE LAWS**\n\n**Zero order:** [A] = [A]₀ - kt\nLinear plot: [A] vs t\nt₁/₂ = [A]₀/(2k)\n\n**First order:** ln[A] = ln[A]₀ - kt, or [A] = [A]₀e^(-kt)\nLinear plot: ln[A] vs t\nt₁/₂ = ln(2)/k = 0.693/k (constant!)\n\n**Second order:** 1/[A] = 1/[A]₀ + kt\nLinear plot: 1/[A] vs t\nt₁/₂ = 1/(k[A]₀)\n\n**TEMPERATURE DEPENDENCE**\nArrhenius equation:\nk = Ae^(-Ea/RT)\n\n• A = frequency factor\n• Ea = activation energy\n• R = 8.314 J/(mol·K)\n\nln k = ln A - Ea/(RT)\n\nPlot ln k vs 1/T: slope = -Ea/R",
                keyPoints: [
                  'Rate = k[A]^m[B]^n',
                  'First order: t₁/₂ = 0.693/k',
                  'Second order: t₁/₂ = 1/(k[A]₀)',
                  'Arrhenius: k = Ae^(-Ea/RT)'
                ],
                flashcards: [
                  { id: 'chm116-fc1', front: 'What is special about first-order half-life?', back: 'For first-order reactions, t₁/₂ = ln(2)/k = 0.693/k. The half-life is CONSTANT and does not depend on concentration. This is characteristic of radioactive decay and many biological processes.', hint: 'Independent of concentration' },
                  { id: 'chm116-fc2', front: 'How do you determine reaction order from data?', back: 'Compare how rate changes when concentration changes: Double [A] → rate doubles = 1st order. Double [A] → rate × 4 = 2nd order. Double [A] → rate unchanged = 0th order. Or plot integrated rate law and see which is linear.', hint: 'Effect of doubling concentration' }
                ]
              }
            ]
          },
          {
            id: 'chm116-ch1-t2',
            number: '1.2',
            title: 'Reaction Mechanisms',
            lessons: [
              {
                id: 'chm116-ch1-t2-l1',
                title: 'Elementary Steps and Rate-Determining Step',
                duration: '18 min',
                type: 'lesson',
                content: "A reaction mechanism is the sequence of elementary steps that describes how a reaction occurs.\n\n**ELEMENTARY REACTIONS**\nSingle molecular events. Rate law comes directly from stoichiometry.\n\n• Unimolecular: A → products, rate = k[A]\n• Bimolecular: A + B → products, rate = k[A][B]\n• Termolecular: A + B + C → products, rate = k[A][B][C] (rare)\n\n**MOLECULARITY**\nNumber of molecules participating in elementary step.\n\n**RATE-DETERMINING STEP**\nThe slowest step determines overall rate.\n\nLike a bottleneck in a pipeline.\n\n**INTERMEDIATES**\nSpecies produced in one step and consumed in another.\nDo NOT appear in overall equation.\n\n**EXAMPLE MECHANISM**\nOverall: 2NO₂ + F₂ → 2NO₂F\n\nStep 1 (slow): NO₂ + F₂ → NO₂F + F\nStep 2 (fast): NO₂ + F → NO₂F\n\nRate = k[NO₂][F₂] (from slow step)\nIntermediate: F atom\n\n**STEADY-STATE APPROXIMATION**\nFor intermediate I:\nd[I]/dt ≈ 0\n\nRate of formation = rate of consumption.\nUse to eliminate [I] from rate expression.\n\n**PRE-EQUILIBRIUM**\nIf step 1 is fast and reversible:\nA ⇌ B (fast equilibrium)\nB → C (slow)\n\nK = [B]/[A]\nRate = k[B] = kK[A]\n\n**CATALYSTS**\n• Lower activation energy\n• Appear in mechanism but regenerated\n• Don't appear in rate law (unless in slow step)",
                keyPoints: [
                  'Elementary step: rate = k × product of concentrations',
                  'Slow step = rate-determining step',
                  'Intermediates formed and consumed',
                  'Steady-state: d[I]/dt = 0'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'chm116-ch2',
        number: 2,
        title: 'Chemical Equilibrium',
        duration: '4hr',
        topics: [
          {
            id: 'chm116-ch2-t1',
            number: '2.1',
            title: 'Equilibrium Constants',
            lessons: [
              {
                id: 'chm116-ch2-t1-l1',
                title: 'The Equilibrium Constant K',
                duration: '18 min',
                type: 'lesson',
                content: "At equilibrium, forward and reverse rates are equal.\n\n**EQUILIBRIUM CONSTANT**\nFor aA + bB ⇌ cC + dD:\n\nKc = [C]^c[D]^d / [A]^a[B]^b\n\n(concentrations at equilibrium)\n\nKp = (PC)^c(PD)^d / (PA)^a(PB)^b\n\n(partial pressures at equilibrium)\n\n**RELATIONSHIP**\nKp = Kc(RT)^Δn\n\nwhere Δn = (c + d) - (a + b) = moles gas products - moles gas reactants\n\n**MEANING OF K**\n• K >> 1: products favored (equilibrium lies right)\n• K << 1: reactants favored (equilibrium lies left)\n• K ≈ 1: significant amounts of both\n\n**RULES FOR K**\n• Pure solids and liquids: activity = 1 (not in K)\n• Reverse reaction: K' = 1/K\n• Multiply equation by n: K' = K^n\n• Add equations: K_total = K₁ × K₂\n\n**REACTION QUOTIENT Q**\nSame formula as K, but using non-equilibrium concentrations.\n\n• Q < K: reaction proceeds forward\n• Q > K: reaction proceeds reverse\n• Q = K: at equilibrium\n\n**ICE TABLES**\nInitial, Change, Equilibrium:\n\n| | A | B | C |\n|Initial| a₀ | b₀ | 0 |\n|Change| -x | -x | +x |\n|Equilibrium| a₀-x | b₀-x | x |\n\nSubstitute into K expression and solve for x.",
                keyPoints: [
                  'Kc = products/reactants at equilibrium',
                  'K >> 1: products favored',
                  'Q < K: forward; Q > K: reverse',
                  'ICE tables to solve equilibrium problems'
                ]
              },
              {
                id: 'chm116-ch2-t1-l2',
                title: 'Le Chatelier\'s Principle',
                duration: '15 min',
                type: 'lesson',
                content: "Le Chatelier's principle: A system at equilibrium responds to stress by shifting to counteract it.\n\n**CONCENTRATION CHANGES**\n• Add reactant: shift right (toward products)\n• Remove reactant: shift left\n• Add product: shift left\n• Remove product: shift right\n\n**PRESSURE CHANGES**\nFor gas-phase equilibria:\n• Increase P: shift toward fewer moles of gas\n• Decrease P: shift toward more moles of gas\n• If Δn = 0: no effect\n\nAdding inert gas at constant volume: no effect (partial pressures unchanged)\n\n**TEMPERATURE CHANGES**\n• Increase T: shift toward endothermic direction\n• Decrease T: shift toward exothermic direction\n\nTreat heat as a \"product\" (exothermic) or \"reactant\" (endothermic).\n\nUnlike other stresses, temperature changes K!\n\n**EFFECT ON K**\nvan't Hoff equation:\nln(K₂/K₁) = (ΔH°/R)(1/T₁ - 1/T₂)\n\n• Endothermic (ΔH° > 0): K increases with T\n• Exothermic (ΔH° < 0): K decreases with T\n\n**CATALYSTS**\n• Speed up both forward and reverse rates equally\n• Reach equilibrium faster\n• Do NOT change K or equilibrium position\n\n**EXAMPLE**\nN₂ + 3H₂ ⇌ 2NH₃ (ΔH° < 0, exothermic)\n• Add N₂: shift right, more NH₃\n• Increase P: shift right (4 mol → 2 mol)\n• Increase T: shift left (opposes heat release), K decreases",
                keyPoints: [
                  'System shifts to oppose stress',
                  'Add reactant → shift toward products',
                  'Increase P → fewer moles of gas',
                  'Only temperature changes K'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'chm116-ch3',
        number: 3,
        title: 'Acids and Bases',
        duration: '5hr',
        topics: [
          {
            id: 'chm116-ch3-t1',
            number: '3.1',
            title: 'Acid-Base Equilibria',
            lessons: [
              {
                id: 'chm116-ch3-t1-l1',
                title: 'pH and Weak Acid Equilibria',
                duration: '22 min',
                type: 'lesson',
                content: "**pH SCALE**\npH = -log[H⁺]\n[H⁺] = 10^(-pH)\n\npOH = -log[OH⁻]\npH + pOH = 14 (at 25°C)\n\n• pH < 7: acidic\n• pH = 7: neutral\n• pH > 7: basic\n\n**STRONG ACIDS AND BASES**\nCompletely dissociate.\nHCl, HBr, HI, HNO₃, H₂SO₄, HClO₄\nNaOH, KOH, Ca(OH)₂, Ba(OH)₂\n\n[H⁺] = C_acid for strong monoprotic acid\n\n**WEAK ACIDS**\nPartially dissociate: HA ⇌ H⁺ + A⁻\n\nKa = [H⁺][A⁻]/[HA]\n\npKa = -log Ka\n\nLarger Ka (smaller pKa) = stronger acid\n\n**SOLVING WEAK ACID PROBLEMS**\nFor C M weak acid with Ka:\n\n| | HA | H⁺ | A⁻ |\n|I| C | 0 | 0 |\n|C| -x | +x | +x |\n|E| C-x | x | x |\n\nKa = x²/(C - x)\n\nIf x << C (5% approximation): x = √(Ka·C)\n[H⁺] = √(Ka·C), pH = ½(pKa - log C)\n\n**WEAK BASES**\nB + H₂O ⇌ BH⁺ + OH⁻\n\nKb = [BH⁺][OH⁻]/[B]\n\n**RELATIONSHIP**\nKa × Kb = Kw = 1.0 × 10⁻¹⁴ (at 25°C)\n\n**POLYPROTIC ACIDS**\nH₂A ⇌ H⁺ + HA⁻ (Ka1)\nHA⁻ ⇌ H⁺ + A²⁻ (Ka2)\n\nKa1 >> Ka2 usually, so [H⁺] ≈ √(Ka1·C)",
                keyPoints: [
                  'pH = -log[H⁺]; pH + pOH = 14',
                  'Ka = [H⁺][A⁻]/[HA]',
                  'Weak acid: [H⁺] ≈ √(Ka·C)',
                  'Ka × Kb = Kw = 10⁻¹⁴'
                ]
              },
              {
                id: 'chm116-ch3-t1-l2',
                title: 'Buffers and Titrations',
                duration: '20 min',
                type: 'lesson',
                content: "**BUFFERS**\nSolutions that resist pH change. Contain weak acid + conjugate base (or weak base + conjugate acid).\n\n**HENDERSON-HASSELBALCH EQUATION**\npH = pKa + log([A⁻]/[HA])\n\nOr for bases:\npOH = pKb + log([BH⁺]/[B])\n\n**BUFFER CAPACITY**\nMaximum when [A⁻] = [HA] (pH = pKa)\nEffective range: pH = pKa ± 1\n\n**PREPARING BUFFERS**\n1. Choose acid with pKa near desired pH\n2. Calculate ratio [A⁻]/[HA] needed\n3. Mix appropriate amounts\n\n**TITRATIONS**\nSlowly add titrant to analyte; track pH.\n\n**Strong acid + strong base:**\n• Equivalence point: pH = 7\n• pH changes rapidly near equivalence\n\n**Weak acid + strong base:**\n• Before equivalence: buffer region\n• Halfway point: pH = pKa\n• Equivalence point: pH > 7 (conjugate base)\n\n**Weak base + strong acid:**\n• Equivalence point: pH < 7 (conjugate acid)\n\n**INDICATORS**\nChange color over ~2 pH units.\nChoose indicator with pKin near equivalence pH.\n\n**COMMON ION EFFECT**\nAdding common ion shifts equilibrium.\nAdding NaA to HA solution:\nHA ⇌ H⁺ + A⁻\nShifts left, decreasing [H⁺], raising pH.",
                keyPoints: [
                  'Buffer: weak acid + conjugate base',
                  'Henderson-Hasselbalch: pH = pKa + log([A⁻]/[HA])',
                  'Halfway point of titration: pH = pKa',
                  'Weak acid/strong base: equivalence pH > 7'
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== BIO 181 - General Biology I ====================
  {
    id: 'bio181',
    title: 'General Biology I',
    code: 'BIO 181',
    subject: 'biology',
    description: 'Cell biology, genetics, molecular biology, and evolution',
    chapters: [
      {
        id: 'bio181-ch1',
        number: 1,
        title: 'Cell Structure and Function',
        duration: '4hr',
        topics: [
          {
            id: 'bio181-ch1-t1',
            number: '1.1',
            title: 'Cell Organization',
            lessons: [
              {
                id: 'bio181-ch1-t1-l1',
                title: 'Prokaryotic vs Eukaryotic Cells',
                duration: '18 min',
                type: 'lesson',
                content: "Cells are the fundamental units of life. They come in two major types.\n\n**PROKARYOTES**\n• No membrane-bound nucleus\n• No membrane-bound organelles\n• Smaller (1-10 μm)\n• Circular chromosome in nucleoid\n• Includes Bacteria and Archaea\n\nStructures:\n• Cell wall (peptidoglycan in bacteria)\n• Plasma membrane\n• Ribosomes (70S)\n• Flagella, pili\n\n**EUKARYOTES**\n• Membrane-bound nucleus\n• Membrane-bound organelles\n• Larger (10-100 μm)\n• Linear chromosomes\n• Includes animals, plants, fungi, protists\n\n**MAJOR ORGANELLES**\n\n**Nucleus:**\n• Nuclear envelope (double membrane)\n• Contains chromatin/chromosomes\n• Nucleolus (rRNA synthesis)\n• Nuclear pores for transport\n\n**Endoplasmic Reticulum:**\n• Rough ER: ribosomes attached, protein synthesis\n• Smooth ER: lipid synthesis, detoxification\n\n**Golgi Apparatus:**\n• Modifies, sorts, packages proteins\n• Cis face (receiving) → trans face (shipping)\n\n**Mitochondria:**\n• Double membrane\n• Own DNA and ribosomes\n• ATP production (cellular respiration)\n• Matrix, cristae\n\n**Chloroplasts (plants):**\n• Double membrane\n• Own DNA and ribosomes\n• Photosynthesis\n• Thylakoids, grana, stroma\n\n**ENDOSYMBIOTIC THEORY**\nMitochondria and chloroplasts were once free-living bacteria that were engulfed by ancestral eukaryotes. Evidence:\n• Own circular DNA\n• Own ribosomes (70S like bacteria)\n• Double membrane\n• Divide independently",
                keyPoints: [
                  'Prokaryotes: no nucleus, no organelles',
                  'Eukaryotes: nucleus + membrane-bound organelles',
                  'Mitochondria: ATP production',
                  'Endosymbiotic theory: organelles from bacteria'
                ],
                flashcards: [
                  { id: 'bio181-fc1', front: 'What is the function of the rough ER?', back: 'Rough ER has ribosomes attached and synthesizes proteins destined for secretion, membrane insertion, or organelles. Proteins are threaded into the ER lumen as they\'re made, then modified and sent to Golgi.', hint: 'Ribosomes = protein synthesis' },
                  { id: 'bio181-fc2', front: 'What evidence supports endosymbiotic theory?', back: 'Mitochondria and chloroplasts: (1) Have their own circular DNA, (2) Have 70S ribosomes like bacteria, (3) Have double membranes, (4) Divide by binary fission. They resemble free-living bacteria in many ways.', hint: 'What do organelles share with bacteria?' }
                ]
              }
            ]
          },
          {
            id: 'bio181-ch1-t2',
            number: '1.2',
            title: 'Membrane Transport',
            lessons: [
              {
                id: 'bio181-ch1-t2-l1',
                title: 'Passive and Active Transport',
                duration: '20 min',
                type: 'lesson',
                content: "The plasma membrane controls what enters and exits the cell.\n\n**MEMBRANE STRUCTURE**\nFluid mosaic model:\n• Phospholipid bilayer (hydrophilic heads, hydrophobic tails)\n• Proteins: integral (embedded) and peripheral (attached)\n• Cholesterol: stabilizes fluidity\n• Carbohydrates: cell recognition\n\n**PASSIVE TRANSPORT (No ATP required)**\nMoves DOWN concentration gradient.\n\n**Simple diffusion:**\nSmall, nonpolar molecules cross directly.\nO₂, CO₂, N₂, small lipids\n\n**Facilitated diffusion:**\nRequires membrane proteins.\n• Channel proteins: create pores (ions, water)\n• Carrier proteins: bind and change shape (glucose)\n\n**Osmosis:**\nDiffusion of water through selectively permeable membrane.\nWater moves toward higher solute concentration.\n\n• Hypotonic: less solute outside, water enters, cell swells\n• Hypertonic: more solute outside, water exits, cell shrinks\n• Isotonic: equal solute, no net movement\n\n**ACTIVE TRANSPORT (ATP required)**\nMoves AGAINST concentration gradient.\n\n**Primary active transport:**\nATP hydrolysis powers movement directly.\nNa⁺/K⁺ pump: 3 Na⁺ out, 2 K⁺ in per ATP\n\n**Secondary active transport:**\nUses gradient created by primary transport.\nCo-transport (symport): same direction\nCounter-transport (antiport): opposite directions\n\n**BULK TRANSPORT**\n• Endocytosis: brings material in (phagocytosis, pinocytosis)\n• Exocytosis: secretes material out",
                keyPoints: [
                  'Passive: down gradient, no ATP',
                  'Active: against gradient, requires ATP',
                  'Na⁺/K⁺ pump: 3 Na⁺ out, 2 K⁺ in',
                  'Osmosis: water moves toward higher solute'
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'bio181-ch2',
        number: 2,
        title: 'Genetics and DNA',
        duration: '5hr',
        topics: [
          {
            id: 'bio181-ch2-t1',
            number: '2.1',
            title: 'DNA Structure and Replication',
            lessons: [
              {
                id: 'bio181-ch2-t1-l1',
                title: 'DNA Double Helix and Replication',
                duration: '22 min',
                type: 'lesson',
                content: "DNA stores and transmits genetic information.\n\n**DNA STRUCTURE**\n• Double helix (Watson & Crick, 1953)\n• Sugar-phosphate backbone\n• Bases point inward, joined by hydrogen bonds\n\n**BASES**\nPurines: Adenine (A), Guanine (G) - two rings\nPyrimidines: Thymine (T), Cytosine (C) - one ring\n\n**BASE PAIRING (Chargaff's rules)**\nA pairs with T (2 hydrogen bonds)\nG pairs with C (3 hydrogen bonds)\n\n**ANTIPARALLEL STRANDS**\nOne strand runs 5' → 3'\nOther runs 3' → 5'\n\n**DNA REPLICATION**\nSemiconservative: each new DNA has one old + one new strand.\n\n**PROCESS**\n1. Helicase unwinds double helix\n2. Single-strand binding proteins stabilize\n3. Primase makes RNA primer\n4. DNA polymerase III adds nucleotides (5' → 3' only!)\n5. Leading strand: continuous synthesis\n6. Lagging strand: Okazaki fragments\n7. DNA polymerase I replaces primers with DNA\n8. Ligase joins fragments\n\n**KEY ENZYMES**\n• Helicase: unwinds DNA\n• Primase: makes RNA primers\n• DNA polymerase III: main replication enzyme\n• DNA polymerase I: primer replacement\n• Ligase: joins fragments\n• Topoisomerase: relieves supercoiling\n\n**PROOFREADING**\nDNA polymerase has 3' → 5' exonuclease activity.\nError rate: ~1 in 10⁹ bases.",
                keyPoints: [
                  'A-T (2 H bonds), G-C (3 H bonds)',
                  'Antiparallel strands: 5\'-3\' and 3\'-5\'',
                  'Semiconservative replication',
                  'DNA pol synthesizes 5\' → 3\' only'
                ]
              }
            ]
          },
          {
            id: 'bio181-ch2-t2',
            number: '2.2',
            title: 'Protein Synthesis',
            lessons: [
              {
                id: 'bio181-ch2-t2-l1',
                title: 'Transcription and Translation',
                duration: '25 min',
                type: 'lesson',
                content: "**CENTRAL DOGMA**\nDNA → RNA → Protein\n(Transcription) (Translation)\n\n**TRANSCRIPTION**\nDNA template → mRNA\n\n1. Initiation: RNA polymerase binds promoter\n2. Elongation: synthesizes RNA 5' → 3'\n3. Termination: reaches terminator sequence\n\n**RNA PROCESSING (Eukaryotes)**\n• 5' cap: modified G nucleotide (protection, translation initiation)\n• 3' poly-A tail: ~200 A nucleotides (stability)\n• Splicing: remove introns, join exons\n\n**GENETIC CODE**\n• 64 codons (triplets of nucleotides)\n• 61 code for amino acids\n• 3 stop codons (UAA, UAG, UGA)\n• AUG = start codon (methionine)\n• Degenerate: multiple codons per amino acid\n• Universal: same in nearly all organisms\n\n**TRANSLATION**\nmRNA → Protein\n\n1. Initiation: ribosome assembles at AUG\n2. Elongation: tRNA brings amino acids\n   • A site: aminoacyl-tRNA enters\n   • P site: peptidyl-tRNA holds growing chain\n   • E site: empty tRNA exits\n3. Termination: stop codon, release factor, polypeptide released\n\n**RIBOSOMES**\n• Prokaryotes: 70S (50S + 30S)\n• Eukaryotes: 80S (60S + 40S)\n\n**MUTATIONS**\n• Silent: no amino acid change\n• Missense: different amino acid\n• Nonsense: premature stop codon\n• Frameshift: insertion/deletion shifts reading frame",
                keyPoints: [
                  'DNA → RNA (transcription) → Protein (translation)',
                  'mRNA processing: cap, poly-A tail, splicing',
                  'AUG = start; UAA/UAG/UGA = stop',
                  'tRNA brings amino acids to ribosome'
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
