import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Flame, Clock, Trophy, ChevronRight, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface Challenge {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

const DAILY_CHALLENGES: Challenge[] = [
  {
    id: 'dc-1', question: 'What is the derivative of sin(x²)?',
    options: ['cos(x²)', '2x·cos(x²)', '2x·sin(x²)', 'cos(2x)'],
    correctIndex: 1, explanation: 'By the chain rule: d/dx[sin(x²)] = cos(x²) · 2x = 2x·cos(x²)',
    topic: 'Calculus', difficulty: 'Medium'
  },
  {
    id: 'dc-2', question: 'What is the integral of 1/x dx?',
    options: ['x²/2 + C', 'ln|x| + C', '1/x² + C', 'e^x + C'],
    correctIndex: 1, explanation: '∫(1/x)dx = ln|x| + C by definition of the natural logarithm.',
    topic: 'Calculus', difficulty: 'Easy'
  },
  {
    id: 'dc-3', question: 'For the matrix A = [[1,2],[3,4]], what is det(A)?',
    options: ['−2', '2', '10', '−10'],
    correctIndex: 0, explanation: 'det(A) = (1)(4) − (2)(3) = 4 − 6 = −2',
    topic: 'Linear Algebra', difficulty: 'Easy'
  },
  {
    id: 'dc-4', question: 'What is the Laplace transform of e^{at}?',
    options: ['1/(s+a)', '1/(s−a)', 's/(s−a)', 'a/(s²+a²)'],
    correctIndex: 1, explanation: 'ℒ{e^(at)} = 1/(s−a) for s > a',
    topic: 'Differential Equations', difficulty: 'Hard'
  },
  {
    id: 'dc-5', question: 'What force does a 5 kg object experience at 9.8 m/s² acceleration?',
    options: ['4.9 N', '14.8 N', '49 N', '98 N'],
    correctIndex: 2, explanation: 'F = ma = 5 kg × 9.8 m/s² = 49 N',
    topic: 'Physics', difficulty: 'Easy'
  },
  {
    id: 'dc-6', question: 'What is the Big-O complexity of binary search?',
    options: ['O(n)', 'O(n²)', 'O(log n)', 'O(1)'],
    correctIndex: 2, explanation: 'Binary search halves the search space each step → O(log n)',
    topic: 'Computer Science', difficulty: 'Easy'
  },
  {
    id: 'dc-7', question: 'The limit of sin(x)/x as x→0 is:',
    options: ['0', '1', '∞', 'Does not exist'],
    correctIndex: 1, explanation: 'lim(x→0) sin(x)/x = 1, a fundamental limit in calculus.',
    topic: 'Calculus', difficulty: 'Medium'
  },
];

function getDailyChallenge(): Challenge {
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  return DAILY_CHALLENGES[dayOfYear % DAILY_CHALLENGES.length];
}

function getTimeRemaining(): string {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setHours(24, 0, 0, 0);
  const diff = tomorrow.getTime() - now.getTime();
  const hours = Math.floor(diff / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  return `${hours}h ${mins}m`;
}

export default function DailyChallenge() {
  const challenge = getDailyChallenge();
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining());

  useEffect(() => {
    const stored = localStorage.getItem('sundevil_daily_challenge');
    if (stored) {
      const data = JSON.parse(stored);
      if (data.challengeId === challenge.id) {
        setSelected(data.selected);
        setRevealed(true);
      }
      setStreak(data.streak || 0);
    }
    const timer = setInterval(() => setTimeLeft(getTimeRemaining()), 60000);
    return () => clearInterval(timer);
  }, [challenge.id]);

  const handleSubmit = () => {
    if (selected === null) return;
    setRevealed(true);
    const isCorrect = selected === challenge.correctIndex;
    const newStreak = isCorrect ? streak + 1 : 0;
    setStreak(newStreak);
    localStorage.setItem('sundevil_daily_challenge', JSON.stringify({
      challengeId: challenge.id, selected, streak: newStreak, date: new Date().toISOString()
    }));
  };

  const difficultyColor = {
    Easy: 'bg-success/10 text-success border-success/20',
    Medium: 'bg-accent/10 text-accent-foreground border-accent/20',
    Hard: 'bg-destructive/10 text-destructive border-destructive/20',
  };

  return (
    <Card className="overflow-hidden border-primary/10 hover:border-primary/20 transition-colors">
      <CardHeader className="pb-3 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <Flame className="h-5 w-5 text-accent" />
            Daily Challenge
          </CardTitle>
          <div className="flex items-center gap-2">
            {streak > 0 && (
              <Badge variant="outline" className="gap-1 text-xs">
                <Trophy className="h-3 w-3" /> {streak} streak
              </Badge>
            )}
            <Badge variant="outline" className="gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" /> {timeLeft}
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <Badge variant="outline" className={cn("text-[10px]", difficultyColor[challenge.difficulty])}>
            {challenge.difficulty}
          </Badge>
          <span className="text-xs text-muted-foreground">{challenge.topic}</span>
        </div>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <p className="text-sm font-medium leading-relaxed">{challenge.question}</p>

        <div className="space-y-2">
          {challenge.options.map((opt, i) => {
            const isCorrect = i === challenge.correctIndex;
            const isSelected = i === selected;
            return (
              <button
                key={i}
                onClick={() => !revealed && setSelected(i)}
                disabled={revealed}
                className={cn(
                  "w-full text-left px-4 py-2.5 rounded-lg border text-sm transition-all",
                  !revealed && isSelected && "border-primary bg-primary/5 ring-1 ring-primary/20",
                  !revealed && !isSelected && "border-border hover:border-primary/30 hover:bg-secondary/50",
                  revealed && isCorrect && "border-success bg-success/10 text-success",
                  revealed && isSelected && !isCorrect && "border-destructive bg-destructive/10 text-destructive",
                  revealed && !isCorrect && !isSelected && "opacity-50"
                )}
              >
                <span className="flex items-center gap-2">
                  {revealed && isCorrect && <Check className="h-4 w-4 text-success shrink-0" />}
                  {revealed && isSelected && !isCorrect && <X className="h-4 w-4 text-destructive shrink-0" />}
                  {opt}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="p-3 rounded-lg bg-muted/50 border border-border/50"
            >
              <p className="text-xs font-medium text-muted-foreground mb-1">Explanation</p>
              <p className="text-sm leading-relaxed">{challenge.explanation}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {!revealed && (
          <Button onClick={handleSubmit} disabled={selected === null} className="w-full gap-2" size="sm">
            Submit Answer <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
