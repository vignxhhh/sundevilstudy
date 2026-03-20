import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Timer, Play, Pause, RotateCcw, Coffee, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StudyTimerProps {
  className?: string;
}

type TimerMode = 'study' | 'break';

const StudyTimer = ({ className }: StudyTimerProps) => {
  const STUDY_TIME = 25 * 60; // 25 minutes
  const BREAK_TIME = 5 * 60; // 5 minutes
  
  const [timeLeft, setTimeLeft] = useState(STUDY_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<TimerMode>('study');
  const [sessions, setSessions] = useState(0);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Timer completed
      if (mode === 'study') {
        setSessions(prev => prev + 1);
        setMode('break');
        setTimeLeft(BREAK_TIME);
      } else {
        setMode('study');
        setTimeLeft(STUDY_TIME);
      }
      setIsRunning(false);
    }
    
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode]);

  const toggleTimer = useCallback(() => {
    setIsRunning(prev => !prev);
  }, []);

  const resetTimer = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(mode === 'study' ? STUDY_TIME : BREAK_TIME);
  }, [mode]);

  const switchMode = useCallback(() => {
    setIsRunning(false);
    if (mode === 'study') {
      setMode('break');
      setTimeLeft(BREAK_TIME);
    } else {
      setMode('study');
      setTimeLeft(STUDY_TIME);
    }
  }, [mode]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = mode === 'study' 
    ? ((STUDY_TIME - timeLeft) / STUDY_TIME) * 100
    : ((BREAK_TIME - timeLeft) / BREAK_TIME) * 100;

  return (
    <Card className={cn("p-4 bg-card/50 backdrop-blur-sm", className)}>
      <div className="flex items-center gap-2 mb-3">
        <Timer className="h-4 w-4 text-primary" />
        <span className="font-semibold text-sm">Pomodoro Timer</span>
        {sessions > 0 && (
          <span className="ml-auto text-xs text-muted-foreground">
            {sessions} session{sessions > 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* Mode indicator */}
      <div className="flex items-center justify-center gap-2 mb-3">
        <button
          onClick={switchMode}
          className={cn(
            "flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-colors",
            mode === 'study' 
              ? "bg-primary text-primary-foreground" 
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          )}
        >
          <BookOpen className="h-3 w-3" />
          Study
        </button>
        <button
          onClick={switchMode}
          className={cn(
            "flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-colors",
            mode === 'break' 
              ? "bg-accent text-accent-foreground" 
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          )}
        >
          <Coffee className="h-3 w-3" />
          Break
        </button>
      </div>

      {/* Timer display */}
      <div className="relative flex items-center justify-center mb-3">
        <div className="relative w-24 h-24">
          {/* Background circle */}
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              className="text-muted"
            />
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 45}`}
              strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
              className={cn(
                "transition-all duration-1000",
                mode === 'study' ? "text-primary" : "text-accent"
              )}
            />
          </svg>
          {/* Time text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold font-mono">{formatTime(timeLeft)}</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={resetTimer}
          className="h-8 w-8"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>
        <Button
          onClick={toggleTimer}
          size="sm"
          className={cn(
            "min-w-20",
            mode === 'break' && "bg-accent hover:bg-accent/90"
          )}
        >
          {isRunning ? (
            <>
              <Pause className="h-4 w-4 mr-1" />
              Pause
            </>
          ) : (
            <>
              <Play className="h-4 w-4 mr-1" />
              Start
            </>
          )}
        </Button>
      </div>
    </Card>
  );
};

export default StudyTimer;