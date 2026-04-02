import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Shield, X, Play, Pause, RotateCcw, Trophy,
  Brain, Eye, Clock, Zap, Lock
} from 'lucide-react';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
  AlertDialogHeader, AlertDialogTitle
} from '@/components/ui/alert-dialog';

interface DeepWorkProps {
  onClose: () => void;
  children?: React.ReactNode;
}

const DeepWorkSanctuary = ({ onClose, children }: DeepWorkProps) => {
  const [duration, setDuration] = useState(45 * 60); // 45 min default
  const [elapsed, setElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [focusScore, setFocusScore] = useState(100);
  const [exitAttempts, setExitAttempts] = useState(0);
  const [tabSwitches, setTabSwitches] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning && elapsed < duration) {
      intervalRef.current = setInterval(() => {
        setElapsed(p => {
          if (p + 1 >= duration) {
            setIsRunning(false);
            setCompleted(true);
            return duration;
          }
          return p + 1;
        });
      }, 1000);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isRunning, duration, elapsed]);

  // Track tab visibility
  useEffect(() => {
    const handler = () => {
      if (document.hidden && isRunning) {
        setTabSwitches(p => p + 1);
        setFocusScore(p => Math.max(0, p - 5));
      }
    };
    document.addEventListener('visibilitychange', handler);
    return () => document.removeEventListener('visibilitychange', handler);
  }, [isRunning]);

  const handleExitAttempt = () => {
    setExitAttempts(p => p + 1);
    setFocusScore(p => Math.max(0, p - 3));
    setShowExitConfirm(true);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (elapsed / duration) * 100 : 0;
  const remaining = duration - elapsed;

  const durations = [
    { label: '25 min', value: 25 * 60 },
    { label: '45 min', value: 45 * 60 },
    { label: '60 min', value: 60 * 60 },
    { label: '90 min', value: 90 * 60 },
  ];

  if (completed) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-[100] bg-background flex items-center justify-center"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 15 }}
          className="text-center max-w-md mx-auto px-6"
        >
          <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
            <Trophy className="h-12 w-12 text-primary" />
          </div>
          <h2 className="text-3xl font-bold mb-2">Deep Work Complete!</h2>
          <p className="text-muted-foreground mb-6">You stayed focused for {formatTime(duration)}</p>

          <Card className="p-6 mb-6 text-left space-y-3">
            <h3 className="font-semibold flex items-center gap-2"><Brain className="h-4 w-4" /> Focus Report</h3>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Focus Score</span>
              <span className={`text-2xl font-bold ${focusScore >= 80 ? 'text-green-500' : focusScore >= 50 ? 'text-yellow-500' : 'text-red-500'}`}>
                {focusScore}%
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tab switches</span>
              <span>{tabSwitches}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Exit attempts</span>
              <span>{exitAttempts}</span>
            </div>
          </Card>

          <Button onClick={onClose} size="lg" className="w-full">
            Return to Study Hub
          </Button>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[100] bg-background flex flex-col"
    >
      {/* Minimal header */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-border/50">
        <div className="flex items-center gap-2 text-primary">
          <Shield className="h-5 w-5" />
          <span className="font-semibold text-sm">Deep Work Sanctuary</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Eye className="h-3.5 w-3.5" />
            Focus: {focusScore}%
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleExitAttempt}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Timer section */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {!isRunning && elapsed === 0 ? (
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-center max-w-sm">
            <Lock className="h-16 w-16 text-primary/40 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Enter Deep Work</h2>
            <p className="text-muted-foreground text-sm mb-6">
              Choose your session length. Once started, exiting will reduce your focus score.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {durations.map(d => (
                <Button
                  key={d.value}
                  variant={duration === d.value ? 'default' : 'outline'}
                  onClick={() => setDuration(d.value)}
                  className="h-12"
                >
                  <Clock className="h-4 w-4 mr-2" />
                  {d.label}
                </Button>
              ))}
            </div>
            <Button size="lg" className="w-full gap-2" onClick={() => setIsRunning(true)}>
              <Play className="h-5 w-5" /> Begin Session
            </Button>
          </motion.div>
        ) : (
          <div className="text-center w-full max-w-lg">
            <div className="relative w-48 h-48 mx-auto mb-8">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="45" fill="none" stroke="hsl(var(--muted))" strokeWidth="4" />
                <circle
                  cx="50" cy="50" r="45" fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="4"
                  strokeDasharray={`${2 * Math.PI * 45}`}
                  strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-mono font-bold">{formatTime(remaining)}</span>
                <span className="text-xs text-muted-foreground mt-1">remaining</span>
              </div>
            </div>

            <Progress value={progress} className="h-1.5 mb-6 max-w-xs mx-auto" />

            <div className="flex items-center justify-center gap-3">
              <Button
                variant="outline" size="icon" className="h-12 w-12 rounded-full"
                onClick={() => setIsRunning(!isRunning)}
              >
                {isRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              </Button>
              <Button
                variant="ghost" size="icon" className="h-10 w-10 rounded-full"
                onClick={() => { setElapsed(0); setIsRunning(false); }}
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>

            {/* Content area */}
            {children && (
              <div className="mt-8 max-h-[40vh] overflow-y-auto text-left">
                {children}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Exit confirmation */}
      <AlertDialog open={showExitConfirm} onOpenChange={setShowExitConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Leave Deep Work?</AlertDialogTitle>
            <AlertDialogDescription>
              You have {formatTime(remaining)} remaining. Leaving early will reduce your focus score.
              {exitAttempts > 1 && ' You've already tried to exit — stay strong!'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Stay Focused</AlertDialogCancel>
            <AlertDialogAction onClick={onClose} className="bg-destructive text-destructive-foreground">
              Exit Anyway
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  );
};

export default DeepWorkSanctuary;
