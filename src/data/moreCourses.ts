import { Course } from '@/types/course';

// Extended course catalog for ASU subjects
export const extendedCourses: Course[] = [
  // ==================== BIO 181 - General Biology I ====================
  {
    id: 'bio181',
    title: 'General Biology I (Majors)',
    code: 'BIO 181',
    subject: 'biology',
    description: 'Unity of life, from molecules to organisms. Emphasis on structure and function at the molecular, cellular, and organismal levels.',
    chapters: [
      {
        id: 'bio181-ch1',
        number: 1,
        title: 'The Chemistry of Life',
        duration: '3hr',
        topics: [
          {
            id: 'bio181-ch1-t1',
            number: '1.1',
            title: 'Water and Carbon',
            lessons: [
              {
                id: 'bio181-ch1-t1-l1',
                title: 'The Importance of Water in Biology',
                duration: '15 min',
                type: 'lesson',
                content: "Water is essential for life as we know it. Its unique properties arise from its molecular structure - two hydrogen atoms covalently bonded to one oxygen atom at an angle of 104.5 degrees.\n\nThe polarity of water molecules leads to hydrogen bonding between molecules. This gives water several life-supporting properties:\n\n1. HIGH SPECIFIC HEAT: Water resists temperature changes, stabilizing environments for organisms.\n\n2. HIGH HEAT OF VAPORIZATION: Evaporation cools organisms (sweating). Takes a lot of energy to convert water to vapor.\n\n3. COHESION AND ADHESION: Water molecules stick to each other (cohesion) and to other surfaces (adhesion). This enables water to be pulled up through plant vessels against gravity.\n\n4. SOLVENT PROPERTIES: Water dissolves more substances than any other liquid. Polar and ionic compounds dissolve readily. This makes water the 'universal solvent' for biological reactions.\n\n5. DENSITY ANOMALY: Ice floats! Water is most dense at 4°C. Ice at 0°C is less dense than liquid water. This insulates lakes in winter, allowing life to survive below the ice.\n\nAcids and bases affect the concentration of hydrogen ions (H⁺) in solution. The pH scale measures this: pH = -log[H⁺]. pH 7 is neutral; below 7 is acidic; above 7 is basic. Living systems have buffers to maintain stable pH.",
                keyPoints: [
                  'Water polarity leads to hydrogen bonding',
                  'High specific heat stabilizes temperature',
                  'Cohesion enables water transport in plants',
                  'pH scale measures hydrogen ion concentration'
                ],
                tips: ['Remember: cohesion is water-to-water, adhesion is water-to-other-surfaces.'],
                video: {
                  url: 'https://www.youtube.com/watch?v=HVT3Y3_gHGg',
                  embedType: 'youtube',
                  description: 'Properties of Water - Biology'
                },
                visualExamples: [
                  {
                    title: 'Water Molecule Structure',
                    mainFormula: 'H₂O - 104.5° Bond Angle',
                    formulaBoxes: [
                      { formula: 'O has partial negative charge (δ⁻)', description: 'Oxygen is more electronegative', highlight: true },
                      { formula: 'H has partial positive charge (δ⁺)', description: 'Hydrogen atoms are electron-poor', highlight: false },
                      { formula: 'Hydrogen bonds: O···H', description: 'Between molecules, not within', highlight: true }
                    ],
                    annotations: [
                      { text: 'Polarity makes water an excellent solvent', position: 'right', arrow: true }
                    ],
                    explanation: 'The bent shape and electronegativity difference create a polar molecule with unique properties.'
                  },
                  {
                    title: 'pH Scale',
                    mainFormula: 'pH = -log[H⁺]',
                    formulaBoxes: [
                      { formula: 'pH 1-6: Acidic', description: 'High H⁺ concentration', highlight: false },
                      { formula: 'pH 7: Neutral', description: '[H⁺] = [OH⁻]', highlight: true },
                      { formula: 'pH 8-14: Basic', description: 'Low H⁺ concentration', highlight: false }
                    ],
                    explanation: 'Each pH unit represents a 10-fold change in H⁺ concentration.'
                  }
                ],
                flashcards: [
                  { id: 'bio-fc1', front: 'Why does ice float on water?', back: 'Water reaches maximum density at 4°C. As it cools further to 0°C, hydrogen bonds form a crystalline lattice that spaces molecules farther apart, making ice less dense than liquid water.', hint: 'Think about the hydrogen bond arrangement' },
                  { id: 'bio-fc2', front: 'What is the difference between cohesion and adhesion?', back: 'Cohesion is the attraction between water molecules (water to water). Adhesion is the attraction between water and other substances (water to glass, for example).', hint: 'Co- means together' },
                  { id: 'bio-fc3', front: 'How do buffers work?', back: 'Buffers are weak acids/bases that donate or accept H⁺ ions to maintain stable pH. They resist changes when acids or bases are added to a solution.', hint: 'They absorb excess H⁺ or release H⁺ as needed' }
                ]
              },
              {
                id: 'bio181-ch1-t1-l2',
                title: 'Carbon and Organic Molecules',
                duration: '18 min',
                type: 'lesson',
                content: "Carbon is the backbone of all organic molecules. Its unique properties make it ideal for building the complex molecules of life:\n\n1. FOUR VALENCE ELECTRONS: Carbon can form four covalent bonds, allowing it to bind to many elements and itself.\n\n2. VERSATILE BONDING: Carbon can form single, double, or triple bonds, creating diverse structures.\n\n3. CHAIN AND RING FORMATION: Carbon atoms can link together into long chains, branched structures, or rings.\n\nFUNCTIONAL GROUPS determine the chemical properties of organic molecules:\n\n• HYDROXYL (-OH): Polar, makes molecules hydrophilic. Found in alcohols, sugars.\n\n• CARBONYL (C=O): Found in aldehydes (terminal) and ketones (internal). Important in sugars.\n\n• CARBOXYL (-COOH): Acidic, can release H⁺. Found in amino acids, fatty acids.\n\n• AMINO (-NH₂): Basic, can accept H⁺. Found in amino acids, nucleotides.\n\n• PHOSPHATE (-PO₄): Highly negative, stores energy. Found in ATP, DNA, phospholipids.\n\n• SULFHYDRYL (-SH): Forms disulfide bridges. Found in proteins (cysteine).\n\nMACROMOLECULES are built by linking monomers through DEHYDRATION SYNTHESIS (removing water to form bonds). HYDROLYSIS breaks polymers apart by adding water. The four major macromolecules are: carbohydrates, lipids, proteins, and nucleic acids.",
                keyPoints: [
                  'Carbon forms 4 covalent bonds enabling complex structures',
                  'Functional groups determine chemical properties',
                  'Dehydration synthesis builds polymers; hydrolysis breaks them',
                  'Four macromolecules: carbs, lipids, proteins, nucleic acids'
                ],
                visualExamples: [
                  {
                    title: 'Common Functional Groups',
                    mainFormula: 'Functional Group → Property',
                    formulaBoxes: [
                      { formula: '-OH (hydroxyl)', description: 'Polar, hydrophilic', highlight: true },
                      { formula: '-COOH (carboxyl)', description: 'Acidic, releases H⁺', highlight: true },
                      { formula: '-NH₂ (amino)', description: 'Basic, accepts H⁺', highlight: true },
                      { formula: '-PO₄ (phosphate)', description: 'Negative, stores energy', highlight: false }
                    ],
                    explanation: 'Recognizing functional groups helps predict how molecules will behave chemically.'
                  }
                ]
              }
            ]
          },
          {
            id: 'bio181-ch1-t2',
            number: '1.2',
            title: 'Macromolecules',
            lessons: [
              {
                id: 'bio181-ch1-t2-l1',
                title: 'Carbohydrates: Structure and Function',
                duration: '16 min',
                type: 'lesson',
                content: "Carbohydrates are sugars and their polymers. General formula: (CH₂O)n. They serve as energy sources and structural materials.\n\nMONOSACCHARIDES (simple sugars):\n• Glucose (C₆H₁₂O₆): Primary energy source for cells. 6-carbon ring.\n• Fructose: Fruit sugar, sweeter than glucose. Same formula, different structure (isomer).\n• Galactose: Component of lactose (milk sugar).\n• Ribose/Deoxyribose: 5-carbon sugars in RNA/DNA.\n\nDISACCHARIDES (two sugars linked):\n• Sucrose = Glucose + Fructose (table sugar)\n• Lactose = Glucose + Galactose (milk sugar)\n• Maltose = Glucose + Glucose (malt sugar)\n\nPOLYSACCHARIDES (many sugars):\n• STARCH: Plant energy storage. Made of α-glucose. Helical structure.\n• GLYCOGEN: Animal energy storage (liver, muscles). Highly branched for quick access.\n• CELLULOSE: Plant cell walls. Made of β-glucose. Straight chains form strong fibers. Most animals can't digest it (no cellulase enzyme).\n• CHITIN: Insect exoskeletons, fungal cell walls. Similar to cellulose but with nitrogen.\n\nThe glycosidic linkage (1-4 or 1-6) and alpha vs beta orientation determine whether polysaccharides are storage or structural.",
                keyPoints: [
                  'Monosaccharides are simple sugars like glucose',
                  'Disaccharides are two sugars linked by glycosidic bonds',
                  'Starch/glycogen for storage; cellulose for structure',
                  'α-linkages are digestible; β-linkages are structural'
                ],
                visualExamples: [
                  {
                    title: 'Carbohydrate Classification',
                    mainFormula: 'Monomer → Polymer',
                    formulaBoxes: [
                      { formula: 'Glucose (C₆H₁₂O₆)', description: 'Monosaccharide monomer', highlight: true },
                      { formula: 'Starch (α-1,4 linkages)', description: 'Plant storage, digestible', highlight: false },
                      { formula: 'Cellulose (β-1,4 linkages)', description: 'Plant structure, indigestible', highlight: false },
                      { formula: 'Glycogen', description: 'Animal storage, highly branched', highlight: false }
                    ],
                    explanation: 'The same glucose monomer forms different polymers with different properties based on linkage type.'
                  }
                ]
              },
              {
                id: 'bio181-ch1-t2-l2',
                title: 'Proteins: Structure and Function',
                duration: '20 min',
                type: 'lesson',
                content: "Proteins are the most functionally diverse macromolecules. They're polymers of amino acids linked by peptide bonds.\n\nAMINO ACID STRUCTURE:\nCentral carbon (α-carbon) attached to:\n• Amino group (-NH₂)\n• Carboxyl group (-COOH)\n• Hydrogen atom\n• R group (side chain) - determines amino acid identity\n\n20 amino acids with different R groups: polar, nonpolar, charged, special (cysteine, proline, glycine).\n\nPROTEIN STRUCTURE LEVELS:\n\n1. PRIMARY: Sequence of amino acids. Determined by DNA. Like letters in a sentence.\n\n2. SECONDARY: Local folding patterns from hydrogen bonding along backbone.\n   • α-helix: Coiled spring, H-bonds every 4 residues\n   • β-sheet: Pleated sheet, H-bonds between parallel/antiparallel strands\n\n3. TERTIARY: Overall 3D shape. From R group interactions:\n   • Hydrophobic interactions (nonpolar R groups cluster inside)\n   • Ionic bonds (charged R groups)\n   • Hydrogen bonds\n   • Disulfide bridges (between cysteines)\n\n4. QUATERNARY: Multiple polypeptide chains together. Example: Hemoglobin (4 subunits).\n\nDENATURATION: Loss of shape (and function) due to heat, pH changes, or chemicals. Primary structure intact but protein unfolds. Can sometimes renature if conditions restored.\n\nPROTEIN FUNCTIONS: Enzymes, transport, structural support, immune defense, hormones, movement.",
                keyPoints: [
                  'Amino acids have amino, carboxyl, and R groups',
                  '4 levels: primary (sequence), secondary (α-helix/β-sheet), tertiary (3D), quaternary (multiple chains)',
                  'R group interactions determine tertiary structure',
                  'Denaturation = loss of shape and function'
                ],
                visualExamples: [
                  {
                    title: 'Protein Structure Hierarchy',
                    mainFormula: 'Primary → Secondary → Tertiary → Quaternary',
                    formulaBoxes: [
                      { formula: 'Primary', description: 'Amino acid sequence', highlight: true },
                      { formula: 'Secondary', description: 'α-helix, β-sheet', highlight: false },
                      { formula: 'Tertiary', description: 'Overall 3D shape', highlight: true },
                      { formula: 'Quaternary', description: 'Multiple subunits', highlight: false }
                    ],
                    annotations: [
                      { text: 'Each level depends on the previous', position: 'left', arrow: true }
                    ],
                    explanation: 'Structure determines function. Disrupting any level can destroy protein activity.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'bio181-ch2',
        number: 2,
        title: 'Cell Structure and Function',
        duration: '4hr',
        topics: [
          {
            id: 'bio181-ch2-t1',
            number: '2.1',
            title: 'Cell Theory and Organization',
            lessons: [
              {
                id: 'bio181-ch2-t1-l1',
                title: 'Prokaryotic vs Eukaryotic Cells',
                duration: '16 min',
                type: 'lesson',
                content: "All cells share common features: plasma membrane, cytoplasm, ribosomes, and genetic material. But they're organized into two fundamental types.\n\nPROKARYOTIC CELLS (Bacteria, Archaea):\n• No membrane-bound nucleus - DNA in nucleoid region\n• No membrane-bound organelles\n• Smaller (0.1-10 μm typically)\n• Circular chromosome + plasmids\n• 70S ribosomes (smaller than eukaryotic)\n• Cell wall (peptidoglycan in bacteria)\n• May have: flagella, pili, capsule\n\nEUKARYOTIC CELLS (Animals, Plants, Fungi, Protists):\n• Membrane-bound nucleus with nuclear envelope\n• Membrane-bound organelles compartmentalize functions\n• Larger (10-100 μm typically)\n• Linear chromosomes in nucleus\n• 80S ribosomes\n• Cytoskeleton for structure and transport\n\nWhy compartmentalization matters:\n• Separates incompatible reactions (synthesis vs breakdown)\n• Increases efficiency (concentrate reactants)\n• Allows specialization\n• Provides more surface area for reactions\n\nENDOSYMBIONT THEORY: Mitochondria and chloroplasts were once free-living prokaryotes engulfed by ancestral eukaryotes. Evidence: own DNA, own ribosomes (70S), double membranes, divide independently.",
                keyPoints: [
                  'Prokaryotes lack membrane-bound nucleus and organelles',
                  'Eukaryotes have compartmentalized organelles',
                  'Compartmentalization increases efficiency and specialization',
                  'Endosymbiont theory explains mitochondria/chloroplast origin'
                ],
                visualExamples: [
                  {
                    title: 'Prokaryote vs Eukaryote',
                    mainFormula: 'Cell Organization Comparison',
                    formulaBoxes: [
                      { formula: 'Prokaryote', description: 'No nucleus, no membrane organelles, 0.1-10 μm', highlight: true },
                      { formula: 'Eukaryote', description: 'Nucleus + organelles, 10-100 μm', highlight: true },
                      { formula: '70S ribosomes', description: 'Prokaryotic (and mitochondria!)', highlight: false },
                      { formula: '80S ribosomes', description: 'Eukaryotic cytoplasm', highlight: false }
                    ],
                    explanation: 'The presence or absence of membrane-bound compartments is the key distinction.'
                  }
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
    id: 'genchem2',
    title: 'General Chemistry for Engineers II',
    code: 'CHM 116',
    subject: 'chemistry',
    description: 'Continuation of general chemistry: kinetics, equilibrium, acids and bases, thermodynamics, electrochemistry',
    chapters: [
      {
        id: 'chm116-ch1',
        number: 1,
        title: 'Chemical Kinetics',
        duration: '3hr',
        topics: [
          {
            id: 'chm116-ch1-t1',
            number: '1.1',
            title: 'Reaction Rates',
            lessons: [
              {
                id: 'chm116-ch1-t1-l1',
                title: 'Understanding Reaction Rates',
                duration: '16 min',
                type: 'lesson',
                content: "Chemical kinetics studies how fast reactions occur. The reaction rate measures change in concentration over time.\n\nFor reaction: aA + bB → cC + dD\n\nRate = -1/a × d[A]/dt = -1/b × d[B]/dt = 1/c × d[C]/dt = 1/d × d[D]/dt\n\nNegative signs for reactants (concentration decreases), positive for products.\n\nRATE LAW expresses rate as function of concentrations:\nRate = k[A]^m[B]^n\n\nwhere:\n• k = rate constant (units depend on order)\n• m, n = reaction orders (found experimentally, NOT from coefficients)\n\nREACTION ORDERS:\n• Zero order: Rate = k (rate independent of concentration)\n• First order: Rate = k[A] (rate proportional to concentration)\n• Second order: Rate = k[A]² or k[A][B]\n\nDetermining rate law from data:\n• Compare experiments where only one concentration changes\n• If doubling [A] doubles rate → first order in A\n• If doubling [A] quadruples rate → second order in A\n• If doubling [A] doesn't change rate → zero order in A\n\nOverall order = sum of individual orders (m + n).\n\nRate constant k depends on temperature (Arrhenius equation): k = Ae^(-Ea/RT)",
                keyPoints: [
                  'Rate = change in concentration / time',
                  'Rate law: Rate = k[A]^m[B]^n (orders from experiment)',
                  'Order from data: double concentration, observe rate change',
                  'k depends on temperature via Arrhenius equation'
                ],
                tips: ['Never assume reaction orders equal stoichiometric coefficients - always determine experimentally!'],
                visualExamples: [
                  {
                    title: 'Determining Reaction Order',
                    mainFormula: 'Rate = k[A]^m[B]^n',
                    formulaBoxes: [
                      { formula: '[A] ×2, Rate ×2', description: 'First order in A (m = 1)', highlight: true },
                      { formula: '[A] ×2, Rate ×4', description: 'Second order in A (m = 2)', highlight: true },
                      { formula: '[A] ×2, Rate ×1', description: 'Zero order in A (m = 0)', highlight: false }
                    ],
                    annotations: [
                      { text: 'Compare experiments that change only ONE variable', position: 'left', arrow: true }
                    ],
                    explanation: 'The relationship between concentration change and rate change reveals the order.'
                  }
                ]
              },
              {
                id: 'chm116-ch1-t1-l2',
                title: 'Integrated Rate Laws and Half-Life',
                duration: '18 min',
                type: 'lesson',
                content: "Integrated rate laws relate concentration to time directly.\n\nZERO ORDER:\nIntegrated: [A]t = [A]₀ - kt\nPlot [A] vs t → straight line, slope = -k\nHalf-life: t₁/₂ = [A]₀/(2k) - depends on initial concentration\n\nFIRST ORDER:\nIntegrated: ln[A]t = ln[A]₀ - kt, or [A]t = [A]₀e^(-kt)\nPlot ln[A] vs t → straight line, slope = -k\nHalf-life: t₁/₂ = ln(2)/k = 0.693/k - CONSTANT, independent of [A]₀\n\nSECOND ORDER (in single reactant):\nIntegrated: 1/[A]t = 1/[A]₀ + kt\nPlot 1/[A] vs t → straight line, slope = k\nHalf-life: t₁/₂ = 1/(k[A]₀) - depends on initial concentration\n\nTo determine order from concentration-time data:\n1. Plot [A] vs t - if linear, zero order\n2. Plot ln[A] vs t - if linear, first order\n3. Plot 1/[A] vs t - if linear, second order\n\nARRHENIUS EQUATION:\nk = Ae^(-Ea/RT)\nln(k) = ln(A) - Ea/(RT)\n\nwhere:\n• A = pre-exponential factor (frequency of collisions)\n• Ea = activation energy\n• R = 8.314 J/(mol·K)\n• T = temperature in Kelvin\n\nTwo-point form: ln(k₂/k₁) = (Ea/R)(1/T₁ - 1/T₂)",
                keyPoints: [
                  'Zero: [A] vs t linear; First: ln[A] vs t linear; Second: 1/[A] vs t linear',
                  'First order half-life is constant: t₁/₂ = 0.693/k',
                  'Arrhenius equation: k = Ae^(-Ea/RT)',
                  'Higher temperature → larger k → faster reaction'
                ],
                visualExamples: [
                  {
                    title: 'Integrated Rate Laws Summary',
                    mainFormula: 'Order → Linear Plot → Half-Life',
                    formulaBoxes: [
                      { formula: 'Zero: [A] vs t', description: 't₁/₂ = [A]₀/2k', highlight: false },
                      { formula: 'First: ln[A] vs t', description: 't₁/₂ = 0.693/k (constant!)', highlight: true },
                      { formula: 'Second: 1/[A] vs t', description: 't₁/₂ = 1/(k[A]₀)', highlight: false }
                    ],
                    explanation: 'The characteristic linear plot identifies the reaction order.'
                  }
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
            title: 'Equilibrium Concepts',
            lessons: [
              {
                id: 'chm116-ch2-t1-l1',
                title: 'The Equilibrium State and Equilibrium Constant',
                duration: '17 min',
                type: 'lesson',
                content: "At equilibrium, forward and reverse reactions occur at equal rates. Concentrations remain constant but reactions continue (dynamic equilibrium).\n\nFor: aA + bB ⇌ cC + dD\n\nEquilibrium constant: K = [C]^c[D]^d / [A]^a[B]^b\n\nIMPORTANT RULES:\n• Only gases and aqueous species in expression\n• Pure solids and liquids have activity = 1 (omitted)\n• K is temperature-dependent\n• K has no units in modern usage\n\nKp vs Kc:\n• Kc uses molar concentrations\n• Kp uses partial pressures for gases\n• Relationship: Kp = Kc(RT)^Δn, where Δn = moles gas products - moles gas reactants\n\nINTERPRETING K:\n• K >> 1: Products favored at equilibrium\n• K << 1: Reactants favored at equilibrium\n• K ≈ 1: Significant amounts of both\n\nREACTION QUOTIENT Q:\nSame formula as K, but with current (non-equilibrium) concentrations.\n• Q < K: Reaction proceeds forward (toward products)\n• Q > K: Reaction proceeds reverse (toward reactants)\n• Q = K: At equilibrium\n\nManipulating equilibrium expressions:\n• Reverse reaction: K' = 1/K\n• Multiply by n: K' = K^n\n• Add reactions: K' = K₁ × K₂",
                keyPoints: [
                  'K = [products]^coef / [reactants]^coef',
                  'Solids and liquids not included in K expression',
                  'Q vs K determines reaction direction',
                  'Kp = Kc(RT)^Δn for gases'
                ],
                visualExamples: [
                  {
                    title: 'Q vs K Comparison',
                    mainFormula: 'Q compared to K → Reaction Direction',
                    formulaBoxes: [
                      { formula: 'Q < K', description: 'Forward reaction, make more products', highlight: true },
                      { formula: 'Q = K', description: 'At equilibrium, no net change', highlight: true },
                      { formula: 'Q > K', description: 'Reverse reaction, make more reactants', highlight: true }
                    ],
                    annotations: [
                      { text: 'System always shifts toward Q = K', position: 'left', arrow: true }
                    ],
                    explanation: 'The reaction quotient Q tells you which way the reaction will shift to reach equilibrium.'
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== PHY 131 - University Physics II ====================
  {
    id: 'physics2',
    title: 'University Physics II',
    code: 'PHY 131',
    subject: 'physics',
    description: 'Electricity and magnetism, circuits, electromagnetic waves, optics, and modern physics',
    chapters: [
      {
        id: 'phy131-ch1',
        number: 1,
        title: 'Electric Charge and Electric Field',
        duration: '4hr',
        topics: [
          {
            id: 'phy131-ch1-t1',
            number: '1.1',
            title: 'Electric Charge and Coulombs Law',
            lessons: [
              {
                id: 'phy131-ch1-t1-l1',
                title: 'Electric Charge and Coulombs Law',
                duration: '18 min',
                type: 'lesson',
                content: "Electric charge is a fundamental property of matter. There are two types: positive and negative.\n\nFUNDAMENTAL FACTS:\n• Like charges repel, opposite charges attract\n• Charge is conserved (cannot be created or destroyed)\n• Charge is quantized: q = ne, where e = 1.602 × 10⁻¹⁹ C\n• Proton: +e, Electron: -e\n\nCOULOMB'S LAW:\nThe electric force between two point charges:\n\nF = k|q₁||q₂|/r²\n\nwhere:\n• k = 8.99 × 10⁹ N·m²/C² (Coulomb's constant)\n• k = 1/(4πε₀), where ε₀ = 8.85 × 10⁻¹² C²/(N·m²)\n• r = distance between charges\n• Force is along the line connecting the charges\n\nAs a vector: F₁₂ = kq₁q₂/r² × r̂₁₂\n• Positive result → repulsion\n• Negative result → attraction\n\nFor multiple charges, use superposition:\nF_net = F₁ + F₂ + F₃ + ...\n\nAdd forces as vectors! Must break into components, add x's and y's separately, then find magnitude and direction.\n\nComparison to gravity:\n• Both are inverse-square laws\n• Electric force can be attractive OR repulsive\n• Electric force is MUCH stronger (≈10³⁶ times for elementary particles)",
                keyPoints: [
                  'Charge is conserved and quantized (q = ne)',
                  'Coulombs Law: F = kq₁q₂/r²',
                  'k = 8.99 × 10⁹ N·m²/C²',
                  'Superposition: vector sum of all forces'
                ],
                tips: ['Remember: Coulombs Law gives magnitude. Determine direction from attraction/repulsion separately.'],
                visualExamples: [
                  {
                    title: 'Coulombs Law',
                    mainFormula: 'F = k|q₁||q₂|/r²',
                    formulaBoxes: [
                      { formula: 'k = 8.99 × 10⁹ N·m²/C²', description: 'Coulombs constant', highlight: true },
                      { formula: 'e = 1.602 × 10⁻¹⁹ C', description: 'Elementary charge', highlight: true },
                      { formula: 'F ∝ 1/r²', description: 'Inverse square law', highlight: false }
                    ],
                    annotations: [
                      { text: 'Like charges repel, opposite attract', position: 'right', arrow: true }
                    ],
                    explanation: 'The force between charges follows the same inverse-square relationship as gravity, but is much stronger.'
                  }
                ]
              },
              {
                id: 'phy131-ch1-t1-l2',
                title: 'Electric Field',
                duration: '17 min',
                type: 'lesson',
                content: "The electric field E is force per unit charge. It describes the effect a charge has on the space around it.\n\nE = F/q₀ (where q₀ is a small positive test charge)\n\nFor a point charge Q:\nE = kQ/r²\nDirection: away from positive Q, toward negative Q\n\nAs a vector: E = kQ/r² × r̂\n\nELECTRIC FIELD LINES:\n• Start on positive charges, end on negative charges\n• Never cross\n• Density indicates field strength\n• Tangent to line gives field direction\n\nSUPERPOSITION for multiple charges:\nE_net = E₁ + E₂ + E₃ + ...\n\nThe electric field exists even without a test charge present. The charge Q creates the field; other charges experience forces when placed in this field.\n\nForce on charge in field:\nF = qE\n• Positive charge: force in direction of E\n• Negative charge: force opposite to E\n\nUNIFORM FIELD:\nBetween parallel plates with opposite charges, E is uniform (constant magnitude and direction).\nE = σ/ε₀ (where σ = surface charge density)\n\nA charged particle in uniform E accelerates uniformly:\na = qE/m",
                keyPoints: [
                  'E = F/q₀ = kQ/r² for point charge',
                  'Field lines: positive → negative, density shows strength',
                  'F = qE relates force and field',
                  'Uniform field between parallel plates: E = σ/ε₀'
                ],
                visualExamples: [
                  {
                    title: 'Electric Field from Point Charge',
                    mainFormula: 'E = kQ/r²',
                    formulaBoxes: [
                      { formula: 'E = F/q₀', description: 'Definition of electric field', highlight: true },
                      { formula: 'F = qE', description: 'Force on charge in field', highlight: true },
                      { formula: 'Direction: + → away, - → toward', description: 'Field line direction', highlight: false }
                    ],
                    explanation: 'The electric field is a vector field that tells you the force per unit positive charge at every point in space.'
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== CSE 310 - Data Structures and Algorithms ====================
  {
    id: 'cse310',
    title: 'Data Structures and Algorithms',
    code: 'CSE 310',
    subject: 'cse',
    description: 'Advanced data structures including heaps, hash tables, balanced trees, and graph algorithms',
    chapters: [
      {
        id: 'cse310-ch1',
        number: 1,
        title: 'Algorithm Analysis',
        duration: '3hr',
        topics: [
          {
            id: 'cse310-ch1-t1',
            number: '1.1',
            title: 'Asymptotic Notation',
            lessons: [
              {
                id: 'cse310-ch1-t1-l1',
                title: 'Big-O, Omega, and Theta Notation',
                duration: '18 min',
                type: 'lesson',
                content: "Asymptotic notation describes how algorithm running time grows with input size n.\n\nBIG-O (Upper Bound): O(g(n))\nf(n) = O(g(n)) means f(n) ≤ c·g(n) for all n ≥ n₀\n'f grows no faster than g'\nExample: 3n² + 5n + 2 = O(n²)\n\nBIG-OMEGA (Lower Bound): Ω(g(n))\nf(n) = Ω(g(n)) means f(n) ≥ c·g(n) for all n ≥ n₀\n'f grows at least as fast as g'\n\nBIG-THETA (Tight Bound): Θ(g(n))\nf(n) = Θ(g(n)) means c₁·g(n) ≤ f(n) ≤ c₂·g(n)\n'f grows exactly as fast as g'\n\nCOMMON COMPLEXITIES (fastest to slowest):\nO(1) - Constant (array access)\nO(log n) - Logarithmic (binary search)\nO(n) - Linear (linear search)\nO(n log n) - Linearithmic (merge sort, quicksort average)\nO(n²) - Quadratic (bubble sort, selection sort)\nO(n³) - Cubic (naive matrix multiplication)\nO(2ⁿ) - Exponential (recursive Fibonacci)\nO(n!) - Factorial (brute force TSP)\n\nANALYSIS TIPS:\n• Drop constants: O(2n) = O(n)\n• Drop lower-order terms: O(n² + n) = O(n²)\n• Nested loops multiply: O(n × n) = O(n²)\n• Sequential code adds: O(n) + O(n²) = O(n²)\n• Logarithms: base doesn't matter (log₂n = log₁₀n × constant)",
                keyPoints: [
                  'Big-O is upper bound (worst case typically)',
                  'Big-Omega is lower bound; Big-Theta is tight bound',
                  'Drop constants and lower-order terms',
                  'Common: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)'
                ],
                tips: ['When analyzing loops: multiply for nested loops, add for sequential code.'],
                visualExamples: [
                  {
                    title: 'Asymptotic Notation Comparison',
                    mainFormula: 'Growth Rate Hierarchy',
                    formulaBoxes: [
                      { formula: 'O(1)', description: 'Constant - instant', highlight: true },
                      { formula: 'O(log n)', description: 'Logarithmic - very fast', highlight: true },
                      { formula: 'O(n)', description: 'Linear - scales well', highlight: false },
                      { formula: 'O(n²)', description: 'Quadratic - gets slow', highlight: false },
                      { formula: 'O(2ⁿ)', description: 'Exponential - impractical', highlight: false }
                    ],
                    explanation: 'The choice of algorithm complexity determines whether a problem is solvable in reasonable time.'
                  }
                ],
                flashcards: [
                  { id: 'cse310-fc1', front: 'What is the time complexity of binary search?', back: 'O(log n) - Each comparison eliminates half of the remaining elements.', hint: 'Dividing by 2 each time' },
                  { id: 'cse310-fc2', front: 'Two nested loops each going to n give what complexity?', back: 'O(n²) - Nested loops multiply: n × n = n²', hint: 'Multiply nested, add sequential' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'cse310-ch2',
        number: 2,
        title: 'Heaps and Priority Queues',
        duration: '3hr',
        topics: [
          {
            id: 'cse310-ch2-t1',
            number: '2.1',
            title: 'Binary Heaps',
            lessons: [
              {
                id: 'cse310-ch2-t1-l1',
                title: 'Heap Structure and Operations',
                duration: '20 min',
                type: 'lesson',
                content: "A binary heap is a complete binary tree satisfying the heap property.\n\nMAX-HEAP PROPERTY:\nParent ≥ both children (root is maximum)\n\nMIN-HEAP PROPERTY:\nParent ≤ both children (root is minimum)\n\nARRAY REPRESENTATION:\nFor element at index i (0-indexed):\n• Parent: (i-1)/2\n• Left child: 2i + 1\n• Right child: 2i + 2\n\nOPERATIONS:\n\nINSERT (O(log n)):\n1. Add element at end (maintain completeness)\n2. 'Bubble up': swap with parent while heap property violated\n\nEXTRACT-MAX/MIN (O(log n)):\n1. Save root value\n2. Move last element to root\n3. 'Bubble down' (heapify): swap with larger/smaller child while violated\n\nPEEK (O(1)):\nReturn root without removing\n\nBUILD-HEAP (O(n)):\nStart from last non-leaf, heapify each node going up\nSurprisingly O(n), not O(n log n)!\n\nHEAPSORT:\n1. Build max-heap from array: O(n)\n2. Repeatedly extract-max and place at end: O(n log n)\nTotal: O(n log n), in-place but not stable\n\nPRIORITY QUEUE:\nAbstract data type supporting:\n• Insert with priority\n• Extract highest priority\n• Peek highest priority\nOften implemented with heaps.",
                keyPoints: [
                  'Max-heap: parent ≥ children; Min-heap: parent ≤ children',
                  'Array: parent at (i-1)/2, children at 2i+1 and 2i+2',
                  'Insert and Extract: O(log n)',
                  'Build-heap: O(n); Heapsort: O(n log n)'
                ],
                visualExamples: [
                  {
                    title: 'Heap Operations',
                    mainFormula: 'Complete Binary Tree + Heap Property',
                    formulaBoxes: [
                      { formula: 'Insert: O(log n)', description: 'Add at end, bubble up', highlight: true },
                      { formula: 'Extract: O(log n)', description: 'Remove root, bubble down', highlight: true },
                      { formula: 'Build-heap: O(n)', description: 'Bottom-up heapify', highlight: false },
                      { formula: 'Peek: O(1)', description: 'Root access', highlight: false }
                    ],
                    annotations: [
                      { text: 'Array storage: no pointers needed', position: 'right', arrow: true }
                    ],
                    explanation: 'Heaps provide efficient priority queue operations with simple array-based implementation.'
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  // ==================== MAT 275 - Modern Differential Equations ====================
  {
    id: 'diffeq',
    title: 'Modern Differential Equations',
    code: 'MAT 275',
    subject: 'math',
    description: 'First and second order differential equations, systems of equations, Laplace transforms, numerical methods',
    chapters: [
      {
        id: 'mat275-ch1',
        number: 1,
        title: 'First Order Differential Equations',
        duration: '4hr',
        topics: [
          {
            id: 'mat275-ch1-t1',
            number: '1.1',
            title: 'Introduction and Separable Equations',
            lessons: [
              {
                id: 'mat275-ch1-t1-l1',
                title: 'What is a Differential Equation?',
                duration: '14 min',
                type: 'lesson',
                content: "A differential equation (DE) is an equation involving a function and its derivatives.\n\nExamples:\ndy/dx = 2x (first order)\nd²y/dx² + y = 0 (second order)\n∂u/∂t = k∂²u/∂x² (partial DE)\n\nORDER: Highest derivative present\nLINEAR vs NONLINEAR: Linear if y and its derivatives appear with power 1 and not multiplied together\n\nSOLUTION: A function y(x) that satisfies the DE when substituted\n• General solution: contains arbitrary constant(s)\n• Particular solution: specific constants determined by initial conditions\n\nINITIAL VALUE PROBLEM (IVP):\nDE + initial condition(s) like y(0) = 3\nFor first-order: need 1 initial condition\nFor second-order: need 2 initial conditions\n\nWhy DEs matter:\n• Model change! Population growth: dP/dt = kP\n• Circuits: L(di/dt) + Ri = V\n• Cooling: dT/dt = -k(T - T_env)\n• Motion: m(d²x/dt²) = F\n\nVerifying solutions: Substitute the proposed solution (and its derivatives) into the DE. If equation is satisfied, it's a solution.",
                keyPoints: [
                  'DE relates function and its derivatives',
                  'Order = highest derivative; linear = no products/powers of y',
                  'General solution has arbitrary constants; particular solution fixed by ICs',
                  'DEs model anything involving rates of change'
                ],
                visualExamples: [
                  {
                    title: 'Differential Equation Types',
                    mainFormula: 'DE Classification',
                    formulaBoxes: [
                      { formula: 'dy/dx = f(x,y)', description: 'First order', highlight: true },
                      { formula: 'd²y/dx² = f(x,y,y\')', description: 'Second order', highlight: true },
                      { formula: 'y\' + p(x)y = q(x)', description: 'Linear first order', highlight: false },
                      { formula: '(y\')² + y = 0', description: 'Nonlinear', highlight: false }
                    ],
                    explanation: 'Classification helps determine which solution method to apply.'
                  }
                ]
              },
              {
                id: 'mat275-ch1-t1-l2',
                title: 'Separable Equations',
                duration: '16 min',
                type: 'lesson',
                content: "A separable equation can be written as:\ndy/dx = f(x)g(y)\n\nSOLUTION METHOD:\n1. Separate variables: dy/g(y) = f(x)dx\n2. Integrate both sides: ∫(1/g(y))dy = ∫f(x)dx\n3. Solve for y (if possible)\n\nExample: dy/dx = xy\nSeparate: dy/y = x dx\nIntegrate: ln|y| = x²/2 + C\nSolve: y = Ae^(x²/2) where A = ±e^C\n\nEXPONENTIAL GROWTH/DECAY:\ndy/dt = ky\nSolution: y = y₀e^(kt)\n• k > 0: exponential growth\n• k < 0: exponential decay\n\nHalf-life (decay): t₁/₂ = ln(2)/|k|\nDoubling time (growth): t_double = ln(2)/k\n\nNEWTON'S LAW OF COOLING:\ndT/dt = -k(T - T_env)\nSolution: T(t) = T_env + (T₀ - T_env)e^(-kt)\n\nLOGISTIC GROWTH:\ndP/dt = kP(1 - P/K)\nSolution: P(t) = K/(1 + Ae^(-kt))\nK = carrying capacity, limits growth",
                keyPoints: [
                  'Separable: dy/dx = f(x)g(y) → separate and integrate',
                  'Exponential: y\' = ky → y = y₀e^(kt)',
                  'Cooling: T = T_env + (T₀ - T_env)e^(-kt)',
                  'Logistic: includes carrying capacity limit'
                ],
                visualExamples: [
                  {
                    title: 'Separable Equation Method',
                    mainFormula: 'dy/dx = f(x)·g(y)',
                    formulaBoxes: [
                      { formula: 'Step 1: dy/g(y) = f(x)dx', description: 'Separate variables', highlight: true },
                      { formula: 'Step 2: ∫(1/g(y))dy = ∫f(x)dx', description: 'Integrate both sides', highlight: true },
                      { formula: 'Step 3: Solve for y', description: 'Apply initial conditions', highlight: false }
                    ],
                    explanation: 'The key is recognizing when variables can be separated to opposite sides.'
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

// Additional practice tests for new courses
export const morePracticeTests = [
  {
    id: 'bio181-midterm1',
    title: 'BIO 181 Midterm 1: Chemistry of Life',
    courseId: 'bio181',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'bio181-m1-q1',
        question: 'Which property of water is most directly responsible for its ability to moderate temperature?',
        options: ['Low surface tension', 'High specific heat', 'Low density as ice', 'High vapor pressure'],
        correctAnswer: 1,
        explanation: 'Water has high specific heat due to hydrogen bonding, meaning it absorbs a lot of heat before its temperature rises.',
        difficulty: 'medium',
        topic: 'Properties of Water'
      },
      {
        id: 'bio181-m1-q2',
        question: 'A solution with pH 4 has how many times more H⁺ than a solution with pH 6?',
        options: ['2 times', '10 times', '100 times', '1000 times'],
        correctAnswer: 2,
        explanation: 'Each pH unit represents a 10-fold change. pH 4 to pH 6 is 2 units = 10² = 100 times more H⁺.',
        difficulty: 'medium',
        topic: 'pH and Buffers'
      },
      {
        id: 'bio181-m1-q3',
        question: 'Which functional group makes a molecule acidic?',
        options: ['Hydroxyl (-OH)', 'Amino (-NH₂)', 'Carboxyl (-COOH)', 'Methyl (-CH₃)'],
        correctAnswer: 2,
        explanation: 'Carboxyl groups can release H⁺, making molecules acidic. Amino groups are basic (accept H⁺).',
        difficulty: 'easy',
        topic: 'Functional Groups'
      },
      {
        id: 'bio181-m1-q4',
        question: 'What type of bond links amino acids in a protein?',
        options: ['Ionic bond', 'Hydrogen bond', 'Peptide bond', 'Glycosidic bond'],
        correctAnswer: 2,
        explanation: 'Amino acids are linked by peptide bonds (covalent) between carboxyl of one and amino of next.',
        difficulty: 'easy',
        topic: 'Proteins'
      },
      {
        id: 'bio181-m1-q5',
        question: 'Which level of protein structure is determined directly by the DNA sequence?',
        options: ['Primary', 'Secondary', 'Tertiary', 'Quaternary'],
        correctAnswer: 0,
        explanation: 'Primary structure (amino acid sequence) is determined by DNA. Other levels fold based on primary structure.',
        difficulty: 'medium',
        topic: 'Protein Structure'
      }
    ]
  },
  {
    id: 'cse310-midterm1',
    title: 'CSE 310 Midterm 1: Analysis & Data Structures',
    courseId: 'cse310',
    duration: '75',
    passingScore: 8,
    questions: [
      {
        id: 'cse310-m1-q1',
        question: 'What is the time complexity of inserting into a binary heap?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctAnswer: 1,
        explanation: 'Insert adds at end (O(1)) then bubbles up at most log n levels.',
        difficulty: 'easy',
        topic: 'Heaps'
      },
      {
        id: 'cse310-m1-q2',
        question: 'For f(n) = 5n² + 3n + 2, which is correct?',
        options: ['f(n) = O(n)', 'f(n) = O(n²)', 'f(n) = O(n³)', 'f(n) = O(2ⁿ)'],
        correctAnswer: 1,
        explanation: 'Dominant term is n². Drop constants and lower terms: O(n²).',
        difficulty: 'easy',
        topic: 'Big-O'
      },
      {
        id: 'cse310-m1-q3',
        question: 'In a max-heap stored in array, where is the parent of element at index i?',
        options: ['i/2', '(i-1)/2', '2i', '2i+1'],
        correctAnswer: 1,
        explanation: 'For 0-indexed arrays: parent at (i-1)/2, children at 2i+1 and 2i+2.',
        difficulty: 'medium',
        topic: 'Heap Implementation'
      },
      {
        id: 'cse310-m1-q4',
        question: 'What is the time complexity of building a heap from an array?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        correctAnswer: 0,
        explanation: 'Build-heap using bottom-up heapify is O(n), not O(n log n)!',
        difficulty: 'medium',
        topic: 'Heaps'
      }
    ]
  },
  {
    id: 'mat275-midterm1',
    title: 'MAT 275 Midterm 1: First Order DEs',
    courseId: 'diffeq',
    duration: '60',
    passingScore: 7,
    questions: [
      {
        id: 'mat275-m1-q1',
        question: 'Solve: dy/dx = 2xy with y(0) = 3',
        options: ['y = 3e^(x²)', 'y = 3e^(2x)', 'y = e^(x²) + 3', 'y = 3x²'],
        correctAnswer: 0,
        explanation: 'Separable: dy/y = 2x dx → ln|y| = x² + C → y = Ae^(x²). y(0)=3 gives A=3.',
        difficulty: 'medium',
        topic: 'Separable Equations'
      },
      {
        id: 'mat275-m1-q2',
        question: 'A population doubles every 5 years. What is the growth constant k?',
        options: ['k = 0.5', 'k = ln(2)/5', 'k = 2/5', 'k = 5ln(2)'],
        correctAnswer: 1,
        explanation: 'Doubling time = ln(2)/k, so k = ln(2)/t_double = ln(2)/5.',
        difficulty: 'medium',
        topic: 'Exponential Growth'
      },
      {
        id: 'mat275-m1-q3',
        question: 'Which is a linear first-order DE?',
        options: ['y\' = y²', 'y\' + 3y = x', 'y\'y = x', '(y\')² + y = 0'],
        correctAnswer: 1,
        explanation: 'Linear: y and y\' appear with power 1 and not multiplied together.',
        difficulty: 'easy',
        topic: 'Classification'
      }
    ]
  }
];