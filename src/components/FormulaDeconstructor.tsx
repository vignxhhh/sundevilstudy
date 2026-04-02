import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Layers, Play, RotateCcw, ChevronRight, Copy, Check } from 'lucide-react';

interface FormulaPart {
  symbol: string;
  name: string;
  description: string;
  color: string;
}

interface FormulaEntry {
  id: string;
  name: string;
  formula: string;
  category: string;
  parts: FormulaPart[];
  builtUp: string[]; // step-by-step build
}

const FORMULAS: FormulaEntry[] = [
  {
    id: 'quadratic',
    name: 'Quadratic Formula',
    formula: 'x = (-b ± √(b²-4ac)) / 2a',
    category: 'Algebra',
    parts: [
      { symbol: 'x', name: 'Solution', description: 'The values of x that satisfy the equation', color: 'bg-blue-500/20 text-blue-700 dark:text-blue-300' },
      { symbol: 'a', name: 'Leading coefficient', description: 'Coefficient of x²', color: 'bg-red-500/20 text-red-700 dark:text-red-300' },
      { symbol: 'b', name: 'Middle coefficient', description: 'Coefficient of x', color: 'bg-green-500/20 text-green-700 dark:text-green-300' },
      { symbol: 'c', name: 'Constant term', description: 'The constant in ax² + bx + c = 0', color: 'bg-purple-500/20 text-purple-700 dark:text-purple-300' },
      { symbol: '±', name: 'Plus or minus', description: 'Gives two solutions (one with +, one with -)', color: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300' },
      { symbol: 'b²-4ac', name: 'Discriminant', description: 'Determines number of real solutions', color: 'bg-orange-500/20 text-orange-700 dark:text-orange-300' },
    ],
    builtUp: [
      'Start with ax² + bx + c = 0',
      'Divide everything by a: x² + (b/a)x + c/a = 0',
      'Complete the square: (x + b/2a)² = (b²-4ac)/4a²',
      'Take square root: x + b/2a = ±√(b²-4ac)/2a',
      'Solve for x: x = (-b ± √(b²-4ac)) / 2a',
    ],
  },
  {
    id: 'derivative-power',
    name: 'Power Rule',
    formula: 'd/dx [xⁿ] = nxⁿ⁻¹',
    category: 'Calculus',
    parts: [
      { symbol: 'd/dx', name: 'Derivative operator', description: 'Take the derivative with respect to x', color: 'bg-blue-500/20 text-blue-700 dark:text-blue-300' },
      { symbol: 'x', name: 'Variable', description: 'The independent variable', color: 'bg-green-500/20 text-green-700 dark:text-green-300' },
      { symbol: 'n', name: 'Exponent', description: 'The power that x is raised to', color: 'bg-red-500/20 text-red-700 dark:text-red-300' },
      { symbol: 'n-1', name: 'New exponent', description: 'Power decreases by 1 after differentiation', color: 'bg-purple-500/20 text-purple-700 dark:text-purple-300' },
    ],
    builtUp: [
      'Given f(x) = xⁿ',
      'Bring the exponent down as coefficient: n·x...',
      'Reduce the exponent by 1: n·xⁿ⁻¹',
      'Result: f\'(x) = nxⁿ⁻¹',
    ],
  },
  {
    id: 'eulers',
    name: "Euler's Formula",
    formula: 'e^(iθ) = cos(θ) + i·sin(θ)',
    category: 'Complex Analysis',
    parts: [
      { symbol: 'e', name: "Euler's number", description: '≈ 2.71828, the base of natural logarithm', color: 'bg-blue-500/20 text-blue-700 dark:text-blue-300' },
      { symbol: 'i', name: 'Imaginary unit', description: '√(-1), the foundation of complex numbers', color: 'bg-red-500/20 text-red-700 dark:text-red-300' },
      { symbol: 'θ', name: 'Angle', description: 'The angle in radians', color: 'bg-green-500/20 text-green-700 dark:text-green-300' },
      { symbol: 'cos(θ)', name: 'Real part', description: 'Horizontal component on unit circle', color: 'bg-purple-500/20 text-purple-700 dark:text-purple-300' },
      { symbol: 'sin(θ)', name: 'Imaginary part', description: 'Vertical component on unit circle', color: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300' },
    ],
    builtUp: [
      'Start with the Taylor series for eˣ',
      'Substitute x = iθ',
      'Separate real and imaginary terms',
      'Real terms = cos(θ) series',
      'Imaginary terms = i·sin(θ) series',
      'Therefore: e^(iθ) = cos(θ) + i·sin(θ)',
    ],
  },
];

const FormulaDeconstructor = ({ className }: { className?: string }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [buildStep, setBuildStep] = useState(0);
  const [isBuilding, setIsBuilding] = useState(false);
  const [copied, setCopied] = useState(false);

  const selected = FORMULAS.find(f => f.id === selectedId);

  const startBuild = () => {
    setIsBuilding(true);
    setBuildStep(0);
  };

  const copyFormula = () => {
    if (selected) {
      navigator.clipboard.writeText(selected.formula);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Card className={`p-5 ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
          <Layers className="h-4 w-4 text-accent" />
        </div>
        <div>
          <h3 className="font-semibold text-sm">Formula Deconstructor</h3>
          <p className="text-xs text-muted-foreground">Break formulas into understandable pieces</p>
        </div>
      </div>

      {/* Formula selector */}
      {!selectedId ? (
        <div className="space-y-2">
          {FORMULAS.map(f => (
            <button
              key={f.id}
              onClick={() => { setSelectedId(f.id); setIsBuilding(false); setBuildStep(0); }}
              className="w-full p-3 rounded-lg border hover:border-primary/50 hover:bg-primary/5 transition-all text-left group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <Badge variant="outline" className="text-[10px] mb-1">{f.category}</Badge>
                  <p className="font-medium text-sm">{f.name}</p>
                  <p className="text-xs font-mono text-muted-foreground">{f.formula}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </button>
          ))}
        </div>
      ) : selected ? (
        <div className="space-y-4">
          {/* Formula display */}
          <div className="p-4 rounded-lg bg-muted/50 text-center relative">
            <p className="text-xs text-muted-foreground mb-1">{selected.name}</p>
            <p className="text-xl font-mono font-bold">{selected.formula}</p>
            <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={copyFormula}>
              {copied ? <Check className="h-3 w-3 text-green-500" /> : <Copy className="h-3 w-3" />}
            </Button>
          </div>

          <AnimatePresence mode="wait">
            {isBuilding ? (
              <motion.div key="build" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Step-by-step derivation</h4>
                {selected.builtUp.map((step, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={i <= buildStep ? { opacity: 1, x: 0 } : { opacity: 0.3, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`flex items-start gap-2 p-2.5 rounded-lg text-sm ${i <= buildStep ? 'bg-primary/5 border border-primary/20' : 'bg-muted/30'}`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${i <= buildStep ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                      {i + 1}
                    </span>
                    <span className="font-mono text-xs">{step}</span>
                  </motion.div>
                ))}
                <div className="flex gap-2">
                  {buildStep < selected.builtUp.length - 1 ? (
                    <Button size="sm" className="flex-1 gap-1" onClick={() => setBuildStep(p => p + 1)}>
                      Next Step <ChevronRight className="h-3 w-3" />
                    </Button>
                  ) : (
                    <Button size="sm" variant="outline" className="flex-1" onClick={() => { setIsBuilding(false); setBuildStep(0); }}>
                      View Components
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" onClick={() => { setIsBuilding(false); setBuildStep(0); }}>
                    <RotateCcw className="h-3 w-3" />
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div key="parts" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Components</h4>
                {selected.parts.map((part, i) => (
                  <motion.div
                    key={part.symbol}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-3 p-2.5 rounded-lg border"
                  >
                    <span className={`px-2 py-1 rounded font-mono text-sm font-bold ${part.color}`}>
                      {part.symbol}
                    </span>
                    <div>
                      <p className="text-sm font-medium">{part.name}</p>
                      <p className="text-xs text-muted-foreground">{part.description}</p>
                    </div>
                  </motion.div>
                ))}
                <Button size="sm" className="w-full gap-1" onClick={startBuild}>
                  <Play className="h-3 w-3" /> Build Step-by-Step
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

          <Button variant="ghost" size="sm" className="w-full text-xs" onClick={() => { setSelectedId(null); setIsBuilding(false); }}>
            ← Choose another formula
          </Button>
        </div>
      ) : null}
    </Card>
  );
};

export default FormulaDeconstructor;
