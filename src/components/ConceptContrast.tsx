import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  GitCompare, 
  ArrowLeftRight, 
  CheckCircle, 
  XCircle,
  BookOpen,
  Lightbulb,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

interface ConceptComparison {
  id: string;
  conceptA: {
    name: string;
    description: string;
    formula?: string;
    useCases: string[];
    keyPoints: string[];
  };
  conceptB: {
    name: string;
    description: string;
    formula?: string;
    useCases: string[];
    keyPoints: string[];
  };
  differences: string[];
  similarities: string[];
  whenToUseA: string;
  whenToUseB: string;
  subject: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

const conceptComparisons: ConceptComparison[] = [
  {
    id: 'laplace-fourier',
    conceptA: {
      name: 'Laplace Transform',
      description: 'Converts time-domain signals to the complex frequency domain (s-domain). Used primarily for analyzing and solving differential equations in control systems.',
      formula: 'F(s) = ∫₀^∞ f(t)e^(-st) dt',
      useCases: ['Control system analysis', 'Circuit transient analysis', 'Solving ODEs with initial conditions'],
      keyPoints: ['Complex frequency variable s = σ + jω', 'Handles transient and steady-state', 'One-sided (causal systems)']
    },
    conceptB: {
      name: 'Fourier Transform',
      description: 'Decomposes signals into their constituent frequencies. Shows the frequency content (spectrum) of a signal without concern for initial conditions.',
      formula: 'F(ω) = ∫_{-∞}^{∞} f(t)e^(-jωt) dt',
      useCases: ['Signal frequency analysis', 'Image processing', 'Audio processing'],
      keyPoints: ['Real frequency variable ω', 'Two-sided (complete signal)', 'Steady-state analysis only']
    },
    differences: [
      'Laplace uses complex s, Fourier uses real frequency ω',
      'Laplace is one-sided (0 to ∞), Fourier is two-sided (-∞ to ∞)',
      'Laplace handles initial conditions, Fourier assumes zero ICs',
      'Laplace includes transient behavior, Fourier only steady-state'
    ],
    similarities: [
      'Both convert time-domain to frequency-domain',
      'Both are integral transforms',
      'Fourier is a special case of Laplace (when s = jω and σ = 0)',
      'Both have inverse transforms to return to time domain'
    ],
    whenToUseA: 'Use Laplace when solving differential equations with initial conditions, analyzing control systems, or studying transient responses in circuits.',
    whenToUseB: 'Use Fourier when analyzing frequency content of signals, processing audio/images, or studying steady-state periodic behavior.',
    subject: 'Electrical Engineering',
    difficulty: 'intermediate'
  },
  {
    id: 'ac-dc',
    conceptA: {
      name: 'DC Circuits',
      description: 'Direct Current flows in one direction with constant magnitude. Resistors, capacitors, and inductors have specific behaviors in DC steady-state.',
      formula: 'V = IR (Ohm\'s Law)',
      useCases: ['Battery-powered devices', 'Electronics power supplies', 'Digital circuits'],
      keyPoints: ['Constant voltage/current', 'Capacitors act as open circuits', 'Inductors act as short circuits (steady-state)']
    },
    conceptB: {
      name: 'AC Circuits',
      description: 'Alternating Current periodically reverses direction. Uses phasors and impedance for analysis.',
      formula: 'V = IZ (where Z is impedance)',
      useCases: ['Power transmission', 'Household electricity', 'Transformers'],
      keyPoints: ['Time-varying sinusoidal signals', 'Uses phasor notation', 'Impedance includes R, X_L, X_C']
    },
    differences: [
      'DC is constant, AC varies sinusoidally with time',
      'DC uses resistance (R), AC uses impedance (Z)',
      'AC can be transformed using transformers, DC cannot',
      'Capacitors block DC, pass AC; Inductors pass DC, impede AC'
    ],
    similarities: [
      'Both follow Kirchhoff\'s laws',
      'Both obey conservation of energy',
      'Power = VI applies to both (with modifications for AC)',
      'Both can be analyzed using circuit theorems'
    ],
    whenToUseA: 'Use DC analysis for battery circuits, steady-state behavior after long time, and digital logic circuits.',
    whenToUseB: 'Use AC analysis for power systems, communication signals, and any time-varying sinusoidal source.',
    subject: 'Electrical Engineering',
    difficulty: 'beginner'
  },
  {
    id: 'static-kinetic-friction',
    conceptA: {
      name: 'Static Friction',
      description: 'The force that prevents an object at rest from starting to move. It can vary from zero up to a maximum value.',
      formula: 'f_s ≤ μ_s N',
      useCases: ['Object at rest on incline', 'Preventing slipping', 'Grip of tires'],
      keyPoints: ['Acts on stationary objects', 'Self-adjusting up to max', 'μ_s > μ_k typically']
    },
    conceptB: {
      name: 'Kinetic Friction',
      description: 'The force that opposes the motion of an object already in motion. Has a constant magnitude.',
      formula: 'f_k = μ_k N',
      useCases: ['Sliding objects', 'Braking vehicles', 'Friction heat generation'],
      keyPoints: ['Acts on moving objects', 'Constant value (not self-adjusting)', 'Opposite to velocity direction']
    },
    differences: [
      'Static acts on rest, kinetic acts on motion',
      'Static is variable (≤ max), kinetic is constant',
      'Static coefficient usually greater than kinetic',
      'Static prevents motion, kinetic opposes motion'
    ],
    similarities: [
      'Both proportional to normal force',
      'Both depend on surface properties',
      'Both always oppose relative motion/tendency',
      'Neither depends on surface area'
    ],
    whenToUseA: 'Use static friction when determining if an object will start moving or finding maximum force before slipping.',
    whenToUseB: 'Use kinetic friction once the object is confirmed to be sliding and you need the constant friction force.',
    subject: 'Physics',
    difficulty: 'beginner'
  },
  {
    id: 'work-energy-momentum',
    conceptA: {
      name: 'Work-Energy Theorem',
      description: 'The net work done on an object equals the change in its kinetic energy. Useful when forces and displacements are known.',
      formula: 'W_net = ΔKE = ½mv_f² - ½mv_i²',
      useCases: ['Finding final velocity from force', 'Variable force problems', 'Path-independent calculations'],
      keyPoints: ['Scalar equation', 'Work = Force × displacement', 'Relates to energy, not direction']
    },
    conceptB: {
      name: 'Impulse-Momentum Theorem',
      description: 'The impulse (force × time) equals the change in momentum. Useful for collisions and forces over time.',
      formula: 'J = Δp = mv_f - mv_i',
      useCases: ['Collision problems', 'Variable force over time', 'Finding average force'],
      keyPoints: ['Vector equation', 'Impulse = Force × time', 'Direction matters']
    },
    differences: [
      'Work-energy uses displacement, impulse-momentum uses time',
      'Work-energy is scalar, impulse-momentum is vector',
      'Work-energy: KE change; Momentum: velocity direction matters',
      'Use energy for "how far", momentum for "how long"'
    ],
    similarities: [
      'Both relate force to motion change',
      'Both are derived from Newton\'s second law',
      'Both have conservation forms',
      'Both useful for avoiding acceleration'
    ],
    whenToUseA: 'Use work-energy when you know force and distance, or when direction doesn\'t matter and you care about speed.',
    whenToUseB: 'Use impulse-momentum for collisions, when you know force and time, or when direction/velocity matters.',
    subject: 'Physics',
    difficulty: 'intermediate'
  }
];

interface ConceptContrastProps {
  className?: string;
  filterSubject?: string;
}

const ConceptContrast = ({ className, filterSubject }: ConceptContrastProps) => {
  const [selectedComparison, setSelectedComparison] = useState<ConceptComparison | null>(null);

  const filteredComparisons = filterSubject 
    ? conceptComparisons.filter(c => c.subject === filterSubject)
    : conceptComparisons;

  const getDifficultyColor = (difficulty: ConceptComparison['difficulty']) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-500/10 text-green-500 border-green-500/30';
      case 'intermediate': return 'bg-amber-500/10 text-amber-500 border-amber-500/30';
      case 'advanced': return 'bg-red-500/10 text-red-500 border-red-500/30';
    }
  };

  if (selectedComparison) {
    return (
      <div className={cn("space-y-6", className)}>
        {/* Back button */}
        <Button
          variant="ghost"
          onClick={() => setSelectedComparison(null)}
          className="gap-2"
        >
          ← Back to comparisons
        </Button>

        {/* Comparison Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="px-4 py-2 rounded-lg bg-primary/10 font-semibold">
              {selectedComparison.conceptA.name}
            </div>
            <ArrowLeftRight className="h-6 w-6 text-muted-foreground" />
            <div className="px-4 py-2 rounded-lg bg-secondary font-semibold">
              {selectedComparison.conceptB.name}
            </div>
          </div>
          <Badge className={cn("capitalize", getDifficultyColor(selectedComparison.difficulty))}>
            {selectedComparison.difficulty}
          </Badge>
        </div>

        {/* Side-by-side comparison */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Concept A */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 rounded-xl border bg-primary/5 border-primary/20"
          >
            <h3 className="text-lg font-bold mb-2">{selectedComparison.conceptA.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {selectedComparison.conceptA.description}
            </p>
            {selectedComparison.conceptA.formula && (
              <div className="p-3 rounded-lg bg-background font-mono text-center mb-4 border">
                {selectedComparison.conceptA.formula}
              </div>
            )}
            <div className="space-y-3">
              <div>
                <h4 className="text-sm font-medium mb-2">Use Cases:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {selectedComparison.conceptA.useCases.map((uc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      {uc}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">Key Points:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {selectedComparison.conceptA.keyPoints.map((kp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Lightbulb className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                      {kp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Concept B */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-6 rounded-xl border bg-secondary/50"
          >
            <h3 className="text-lg font-bold mb-2">{selectedComparison.conceptB.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {selectedComparison.conceptB.description}
            </p>
            {selectedComparison.conceptB.formula && (
              <div className="p-3 rounded-lg bg-background font-mono text-center mb-4 border">
                {selectedComparison.conceptB.formula}
              </div>
            )}
            <div className="space-y-3">
              <div>
                <h4 className="text-sm font-medium mb-2">Use Cases:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {selectedComparison.conceptB.useCases.map((uc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                      {uc}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">Key Points:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {selectedComparison.conceptB.keyPoints.map((kp, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Lightbulb className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                      {kp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Differences & Similarities */}
        <Tabs defaultValue="differences" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="differences">Key Differences</TabsTrigger>
            <TabsTrigger value="similarities">Similarities</TabsTrigger>
          </TabsList>
          <TabsContent value="differences" className="mt-4">
            <div className="space-y-2">
              {selectedComparison.differences.map((diff, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-lg bg-amber-500/5 border border-amber-500/20"
                >
                  <XCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                  <span className="text-sm">{diff}</span>
                </motion.div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="similarities" className="mt-4">
            <div className="space-y-2">
              {selectedComparison.similarities.map((sim, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-lg bg-green-500/5 border border-green-500/20"
                >
                  <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                  <span className="text-sm">{sim}</span>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* When to Use */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border bg-primary/5 border-primary/20">
            <h4 className="font-medium mb-2 flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              When to use {selectedComparison.conceptA.name}
            </h4>
            <p className="text-sm text-muted-foreground">{selectedComparison.whenToUseA}</p>
          </div>
          <div className="p-4 rounded-xl border bg-secondary/50">
            <h4 className="font-medium mb-2 flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              When to use {selectedComparison.conceptB.name}
            </h4>
            <p className="text-sm text-muted-foreground">{selectedComparison.whenToUseB}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
          <GitCompare className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-bold">Concept Contrast</h2>
          <p className="text-sm text-muted-foreground">Compare similar concepts side-by-side</p>
        </div>
      </div>

      {/* Comparison Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {filteredComparisons.map((comparison) => (
          <motion.button
            key={comparison.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedComparison(comparison)}
            className="p-5 rounded-xl border bg-card text-left hover:border-primary/50 transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <ArrowLeftRight className="h-5 w-5 text-primary" />
                <Badge variant="outline" className="text-xs">
                  {comparison.subject}
                </Badge>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
            <h3 className="font-semibold mb-1">
              {comparison.conceptA.name} vs {comparison.conceptB.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {comparison.differences[0]}
            </p>
            <Badge className={cn("mt-3 capitalize", getDifficultyColor(comparison.difficulty))}>
              {comparison.difficulty}
            </Badge>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default ConceptContrast;
