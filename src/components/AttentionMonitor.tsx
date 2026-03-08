import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff, Coffee, Brain, AlertTriangle } from 'lucide-react';

interface AttentionMonitorProps {
  className?: string;
}

export default function AttentionMonitor({ className }: AttentionMonitorProps) {
  const [lastActivity, setLastActivity] = useState(Date.now());
  const [isIdle, setIsIdle] = useState(false);
  const [idleMinutes, setIdleMinutes] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  const resetTimer = useCallback(() => {
    setLastActivity(Date.now());
    setIsIdle(false);
    setDismissed(false);
  }, []);

  useEffect(() => {
    const events = ['mousemove', 'keydown', 'scroll', 'click', 'touchstart'];
    events.forEach(e => window.addEventListener(e, resetTimer));
    return () => events.forEach(e => window.removeEventListener(e, resetTimer));
  }, [resetTimer]);

  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = (Date.now() - lastActivity) / 1000 / 60;
      setIdleMinutes(Math.floor(elapsed));
      if (elapsed >= 3 && !dismissed) {
        setIsIdle(true);
      }
    }, 10000);
    return () => clearInterval(interval);
  }, [lastActivity, dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    setIsIdle(false);
  };

  return (
    <AnimatePresence>
      {isIdle && !dismissed && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          className={`fixed bottom-24 right-4 z-50 ${className}`}
        >
          <Card className="p-4 w-72 shadow-2xl border-l-4 border-l-warning bg-card">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center shrink-0">
                <Coffee className="h-5 w-5 text-warning" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold mb-1">Still studying? ☕</p>
                <p className="text-xs text-muted-foreground mb-3">
                  You've been idle for {idleMinutes}+ minutes. Take a short break or refocus!
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="text-xs h-7" onClick={handleDismiss}>
                    <Brain className="h-3 w-3 mr-1" />
                    I'm focused
                  </Button>
                  <Button size="sm" variant="outline" className="text-xs h-7" onClick={handleDismiss}>
                    <Coffee className="h-3 w-3 mr-1" />
                    Taking a break
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
