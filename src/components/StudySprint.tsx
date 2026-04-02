import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Zap, Play, Pause, RotateCcw, Trophy, Target, Clock, Flame } from 'lucide-react';

const SPRINT_DURATION = 15 * 60; // 15 minutes

interface SprintStats {
  totalSprints: number;
  totalMinutes: number;
  bestStreak: number;
  currentStreak: number;
}

const StudySprint = ({ className }: { className?: string }) => {
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [goal, setGoal] = useState('');
  const [completed, setCompleted] = useState(false);
  const [reflection, setReflection] = useState('');
  const [stats, setStats] = useState<SprintStats>(() => {
    try {
      return JSON.parse(localStorage.getItem('study_sprint_stats') || '{}') as SprintStats;
    } catch { return { totalSprints: 0, totalMinutes: 0, bestStreak: 0, currentStreak: 0 }; }
  });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isActive && !isPaused && elapsed < SPRINT_DURATION) {
      intervalRef.current = setInterval(() => {
        setElapsed(p => {
          if (p + 1 >= SPRINT_DURATION) {
            setIsActive(false);
            setCompleted(true);
            const newStats = {
              totalSprints: (stats.totalSprints || 0) + 1,
              totalMinutes: (stats.totalMinutes || 0) + 15,
              currentStreak: (stats.currentStreak || 0) + 1,
              bestStreak: Math.max((stats.bestStreak || 0), (stats.currentStreak || 0) + 1),
            };
            setStats(newStats);
            localStorage.setItem('study_sprint_stats', JSON.stringify(newStats));
            return SPRINT_DURATION;
          }
          return p + 1;
        });
      }, 1000);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isActive, isPaused, elapsed, stats]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  const remaining = SPRINT_DURATION - elapsed;
  const progress = (elapsed / SPRINT_DURATION) * 100;
  const urgency = progress > 80 ? 'text-red-500' : progress > 50 ? 'text-yellow-500' : 'text-primary';

  const startSprint = () => {
    if (!goal.trim()) return;
    setIsActive(true);
    setElapsed(0);
    setCompleted(false);
    setReflection('');
  };

  const reset = () => {
    setIsActive(false);
    setIsPaused(false);
    setElapsed(0);
    setCompleted(false);
    setGoal('');
    setReflection('');
  };

  const goals = [
    'Complete 10 practice problems',
    'Read and annotate one chapter section',
    'Review all flashcards for this topic',
    'Solve 5 worked examples',
    'Summarize key formulas',
  ];

  return (
    <Card className={`p-6 ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Zap className="h-4 w-4 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-sm">Study Sprint</h3>
          <p className="text-xs text-muted-foreground">15-minute focused bursts</p>
        </div>
        {stats.currentStreak > 0 && (
          <Badge variant="secondary" className="ml-auto gap-1">
            <Flame className="h-3 w-3" /> {stats.currentStreak} streak
          </Badge>
        )}
      </div>

      <AnimatePresence mode="wait">
        {completed ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-4">
            <Trophy className="h-12 w-12 text-primary mx-auto" />
            <h4 className="font-bold text-lg">Sprint Complete! 🎉</h4>
            <p className="text-sm text-muted-foreground">Goal: {goal}</p>
            <textarea
              className="w-full p-3 border rounded-lg text-sm bg-background resize-none"
              rows={2}
              placeholder="Quick reflection: Did you achieve your goal?"
              value={reflection}
              onChange={e => setReflection(e.target.value)}
            />
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" onClick={reset}>New Sprint</Button>
              <Button className="flex-1 gap-1" onClick={() => { setGoal(''); setCompleted(false); setElapsed(0); }}>
                <Zap className="h-4 w-4" /> Chain Sprint
              </Button>
            </div>
          </motion.div>
        ) : isActive ? (
          <motion.div key="active" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-1">
                <Target className="h-3 w-3 inline mr-1" />{goal}
              </p>
              <span className={`text-5xl font-mono font-bold ${urgency} transition-colors`}>
                {formatTime(remaining)}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
            <div className="flex justify-center gap-2">
              <Button variant="outline" size="icon" onClick={() => setIsPaused(!isPaused)}>
                {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={reset}>
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div key="setup" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            <p className="text-xs text-muted-foreground">Set your sprint goal:</p>
            <input
              type="text"
              className="w-full p-2.5 border rounded-lg text-sm bg-background"
              placeholder="What will you accomplish?"
              value={goal}
              onChange={e => setGoal(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && startSprint()}
            />
            <div className="flex flex-wrap gap-1.5">
              {goals.map(g => (
                <button
                  key={g}
                  onClick={() => setGoal(g)}
                  className="text-xs px-2 py-1 rounded-full border hover:bg-primary/10 transition-colors"
                >
                  {g}
                </button>
              ))}
            </div>
            <Button className="w-full gap-2" onClick={startSprint} disabled={!goal.trim()}>
              <Play className="h-4 w-4" /> Start Sprint
            </Button>

            {stats.totalSprints > 0 && (
              <div className="grid grid-cols-3 gap-2 pt-2 border-t">
                <div className="text-center">
                  <p className="text-lg font-bold">{stats.totalSprints}</p>
                  <p className="text-[10px] text-muted-foreground">Sprints</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold">{stats.totalMinutes}</p>
                  <p className="text-[10px] text-muted-foreground">Minutes</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold">{stats.bestStreak}</p>
                  <p className="text-[10px] text-muted-foreground">Best Streak</p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
};

export default StudySprint;
