import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  ChevronDown, 
  ChevronRight,
  Search,
  Filter,
  BookOpen,
  Lightbulb,
  Target
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface CommonMistake {
  id: string;
  title: string;
  topic: string;
  subject: string;
  wrongApproach: string;
  correctApproach: string;
  whyItHappens: string;
  howToAvoid: string;
  frequency: 'very common' | 'common' | 'occasional';
  relatedConcepts: string[];
}

// Sample mistake library data
const mistakeLibrary: CommonMistake[] = [
  {
    id: 'calc-1',
    title: 'Forgetting the Chain Rule',
    topic: 'Derivatives',
    subject: 'Calculus',
    wrongApproach: 'd/dx[sin(x²)] = cos(x²)',
    correctApproach: 'd/dx[sin(x²)] = cos(x²) · 2x = 2x·cos(x²)',
    whyItHappens: 'Students often forget that when differentiating a composite function, they need to multiply by the derivative of the inner function.',
    howToAvoid: 'Always ask yourself: "Is this a function of a function?" If yes, identify the outer and inner functions and apply the chain rule.',
    frequency: 'very common',
    relatedConcepts: ['Chain Rule', 'Composite Functions', 'Derivatives of Trigonometric Functions']
  },
  {
    id: 'calc-2',
    title: 'Confusing Derivative and Integral Notation',
    topic: 'Integration',
    subject: 'Calculus',
    wrongApproach: '∫x² = x³ (missing the constant and dx)',
    correctApproach: '∫x² dx = (x³/3) + C',
    whyItHappens: 'Rushing through problems or not paying attention to notation. The "dx" and "+C" are essential parts of indefinite integrals.',
    howToAvoid: 'Make it a habit to always write the complete notation. Never write an indefinite integral without "+C".',
    frequency: 'very common',
    relatedConcepts: ['Indefinite Integrals', 'Antiderivatives', 'Constant of Integration']
  },
  {
    id: 'physics-1',
    title: 'Sign Errors in Free Body Diagrams',
    topic: 'Forces & Motion',
    subject: 'Physics',
    wrongApproach: 'Adding all forces without considering direction',
    correctApproach: 'Establish a coordinate system first, then assign positive/negative signs based on direction.',
    whyItHappens: 'Not establishing a clear coordinate system before solving, or inconsistently applying sign conventions.',
    howToAvoid: 'Always draw a coordinate system first. Label which direction is positive. Apply signs consistently throughout the problem.',
    frequency: 'very common',
    relatedConcepts: ['Free Body Diagrams', 'Newton\'s Laws', 'Vector Addition']
  },
  {
    id: 'physics-2',
    title: 'Using Wrong Kinematic Equation',
    topic: 'Kinematics',
    subject: 'Physics',
    wrongApproach: 'Using v = v₀ + at when time is unknown',
    correctApproach: 'Identify what variables you have and what you need, then choose the equation that includes those variables.',
    whyItHappens: 'Memorizing equations without understanding when each applies, or not listing known/unknown variables first.',
    howToAvoid: 'Create a list: write down every known value and identify the unknown. Then pick the kinematic equation that contains exactly those variables.',
    frequency: 'common',
    relatedConcepts: ['Kinematic Equations', 'Projectile Motion', 'Constant Acceleration']
  },
  {
    id: 'circuits-1',
    title: 'Confusing Series and Parallel Resistance',
    topic: 'Circuits',
    subject: 'Electrical Engineering',
    wrongApproach: 'Using 1/R = 1/R₁ + 1/R₂ for series circuits',
    correctApproach: 'Series: R_total = R₁ + R₂ + ... | Parallel: 1/R_total = 1/R₁ + 1/R₂ + ...',
    whyItHappens: 'Mixing up the formulas for series and parallel configurations.',
    howToAvoid: 'Remember: In series, current is the same (resistances add). In parallel, voltage is the same (reciprocals add).',
    frequency: 'very common',
    relatedConcepts: ['Ohm\'s Law', 'Kirchhoff\'s Laws', 'Equivalent Resistance']
  },
  {
    id: 'algebra-1',
    title: 'Distributing Exponents Incorrectly',
    topic: 'Algebra',
    subject: 'Mathematics',
    wrongApproach: '(a + b)² = a² + b²',
    correctApproach: '(a + b)² = a² + 2ab + b²',
    whyItHappens: 'Incorrectly applying the power to each term separately, forgetting the cross term.',
    howToAvoid: 'Use FOIL for binomials or remember the formula: (a + b)² = a² + 2ab + b²',
    frequency: 'very common',
    relatedConcepts: ['Binomial Expansion', 'FOIL Method', 'Algebraic Identities']
  },
  {
    id: 'calc-3',
    title: 'Mixing Up Limit Laws',
    topic: 'Limits',
    subject: 'Calculus',
    wrongApproach: 'lim(f/g) = lim(f)/lim(g) when lim(g) = 0',
    correctApproach: 'When denominator approaches 0, use L\'Hôpital\'s Rule or algebraic manipulation to resolve the indeterminate form.',
    whyItHappens: 'Limit laws only apply when the individual limits exist and are finite. 0/0 is an indeterminate form.',
    howToAvoid: 'Always check if you\'re getting an indeterminate form (0/0, ∞/∞, etc.) before applying limit laws.',
    frequency: 'common',
    relatedConcepts: ['Limit Laws', 'Indeterminate Forms', 'L\'Hôpital\'s Rule']
  },
];

interface MistakeLibraryProps {
  className?: string;
  filterSubject?: string;
}

const MistakeLibrary = ({ className, filterSubject }: MistakeLibraryProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedMistake, setExpandedMistake] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(filterSubject || null);

  const subjects = useMemo(() => {
    return [...new Set(mistakeLibrary.map(m => m.subject))];
  }, []);

  const filteredMistakes = useMemo(() => {
    return mistakeLibrary.filter(mistake => {
      const matchesSearch = !searchQuery || 
        mistake.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mistake.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mistake.relatedConcepts.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesSubject = !selectedSubject || mistake.subject === selectedSubject;

      return matchesSearch && matchesSubject;
    });
  }, [searchQuery, selectedSubject]);

  const getFrequencyColor = (frequency: CommonMistake['frequency']) => {
    switch (frequency) {
      case 'very common': return 'bg-destructive/10 text-destructive border-destructive/30';
      case 'common': return 'bg-accent/10 text-primary border-accent/30';
      case 'occasional': return 'bg-primary/10 text-primary border-primary/30';
    }
  };

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
            <AlertTriangle className="h-6 w-6 text-destructive" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Mistake Library</h2>
            <p className="text-sm text-muted-foreground">Learn from common errors to avoid them in exams</p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search mistakes by topic or concept..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={selectedSubject === null ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedSubject(null)}
            >
              All
            </Button>
            {subjects.map(subject => (
              <Button
                key={subject}
                variant={selectedSubject === subject ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedSubject(subject)}
              >
                {subject}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Mistakes List */}
      <div className="space-y-3">
        {filteredMistakes.map((mistake) => (
          <motion.div
            key={mistake.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border rounded-xl overflow-hidden bg-card"
          >
            {/* Header */}
            <button
              onClick={() => setExpandedMistake(
                expandedMistake === mistake.id ? null : mistake.id
              )}
              className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-primary shrink-0" />
                <div>
                  <h3 className="font-medium">{mistake.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {mistake.topic}
                    </Badge>
                    <Badge 
                      variant="outline" 
                      className={cn("text-xs capitalize", getFrequencyColor(mistake.frequency))}
                    >
                      {mistake.frequency}
                    </Badge>
                  </div>
                </div>
              </div>
              {expandedMistake === mistake.id ? (
                <ChevronDown className="h-5 w-5 text-muted-foreground" />
              ) : (
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              )}
            </button>

            {/* Expanded Content */}
            <AnimatePresence>
              {expandedMistake === mistake.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 pt-0 space-y-4">
                    {/* Wrong vs Correct */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/20">
                        <div className="flex items-center gap-2 mb-2">
                          <XCircle className="h-4 w-4 text-destructive" />
                          <span className="font-medium text-sm text-destructive">Wrong Approach</span>
                        </div>
                        <code className="text-sm bg-destructive/10 px-2 py-1 rounded block">
                          {mistake.wrongApproach}
                        </code>
                      </div>
                      <div className="p-4 rounded-lg bg-success/5 border border-success/20">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle className="h-4 w-4 text-success" />
                          <span className="font-medium text-sm text-success">Correct Approach</span>
                        </div>
                        <code className="text-sm bg-success/10 px-2 py-1 rounded block">
                          {mistake.correctApproach}
                        </code>
                      </div>
                    </div>

                    {/* Why & How */}
                    <div className="space-y-3">
                      <div className="p-4 rounded-lg bg-muted/50">
                        <div className="flex items-center gap-2 mb-2">
                          <Lightbulb className="h-4 w-4 text-primary" />
                          <span className="font-medium text-sm">Why It Happens</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{mistake.whyItHappens}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                        <div className="flex items-center gap-2 mb-2">
                          <Target className="h-4 w-4 text-primary" />
                          <span className="font-medium text-sm text-primary">How to Avoid</span>
                        </div>
                        <p className="text-sm">{mistake.howToAvoid}</p>
                      </div>
                    </div>

                    {/* Related Concepts */}
                    <div className="flex items-center gap-2 flex-wrap">
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Related:</span>
                      {mistake.relatedConcepts.map((concept, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {concept}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {filteredMistakes.length === 0 && (
        <div className="text-center py-12">
          <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-medium mb-2">No mistakes found</h3>
          <p className="text-sm text-muted-foreground">
            Try adjusting your search or filter
          </p>
        </div>
      )}
    </div>
  );
};

export default MistakeLibrary;
