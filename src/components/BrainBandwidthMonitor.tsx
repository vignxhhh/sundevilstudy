import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Brain, Battery, BatteryLow, BatteryMedium, Coffee, X, TrendingUp, Zap } from 'lucide-react';

interface BrainBandwidthMonitorProps {
  className?: string;
  onSuggestBreak?: () => void;
}

interface SessionData {
  conceptsLearned: string[];
  startTime: number;
  lastActivity: number;
  lessonsViewed: number;
  breaksTaken: number;
}

const MAX_CONCEPTS = 15; // cognitive overload threshold
const BREAK_SUGGESTION_THRESHOLD = 10;
const SESSION_KEY = 'sundevil-brain-bandwidth';

export default function BrainBandwidthMonitor({ className, onSuggestBreak }: BrainBandwidthMonitorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showBreakSuggestion, setShowBreakSuggestion] = useState(false);
  const [session, setSession] = useState<SessionData>(() => {
    const saved = localStorage.getItem(SESSION_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Reset if last activity was more than 2 hours ago
      if (Date.now() - parsed.lastActivity > 2 * 60 * 60 * 1000) {
        return { conceptsLearned: [], startTime: Date.now(), lastActivity: Date.now(), lessonsViewed: 0, breaksTaken: 0 };
      }
      return parsed;
    }
    return { conceptsLearned: [], startTime: Date.now(), lastActivity: Date.now(), lessonsViewed: 0, breaksTaken: 0 };
  });

  const bandwidth = Math.min(100, Math.round((session.conceptsLearned.length / MAX_CONCEPTS) * 100));
  const studyMinutes = Math.round((Date.now() - session.startTime) / 1000 / 60);

  useEffect(() => {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ ...session, lastActivity: Date.now() }));
  }, [session]);

  useEffect(() => {
    if (bandwidth >= (BREAK_SUGGESTION_THRESHOLD / MAX_CONCEPTS) * 100 && session.breaksTaken === 0) {
      setShowBreakSuggestion(true);
    }
  }, [bandwidth, session.breaksTaken]);

  const addConcept = useCallback((concept: string) => {
    setSession(prev => {
      if (prev.conceptsLearned.includes(concept)) return prev;
      return {
        ...prev,
        conceptsLearned: [...prev.conceptsLearned, concept],
        lessonsViewed: prev.lessonsViewed + 1,
        lastActivity: Date.now(),
      };
    });
  }, []);

  const takeBreak = () => {
    setSession(prev => ({ ...prev, breaksTaken: prev.breaksTaken + 1 }));
    setShowBreakSuggestion(false);
    onSuggestBreak?.();
  };

  const resetSession = () => {
    setSession({ conceptsLearned: [], startTime: Date.now(), lastActivity: Date.now(), lessonsViewed: 0, breaksTaken: 0 });
    setShowBreakSuggestion(false);
  };

  const getBandwidthColor = () => {
    if (bandwidth < 40) return 'text-success';
    if (bandwidth < 70) return 'text-warning';
    return 'text-destructive';
  };

  const getBandwidthIcon = () => {
    if (bandwidth < 40) return Battery;
    if (bandwidth < 70) return BatteryMedium;
    return BatteryLow;
  };

  const getBandwidthLabel = () => {
    if (bandwidth < 30) return 'Fresh & Ready';
    if (bandwidth < 50) return 'Warming Up';
    if (bandwidth < 70) return 'In The Zone';
    if (bandwidth < 85) return 'Getting Full';
    return 'Overloaded!';
  };

  const BattIcon = getBandwidthIcon();

  // Expose addConcept globally for other components
  useEffect(() => {
    (window as any).__brainBandwidth = { addConcept };
    return () => { delete (window as any).__brainBandwidth; };
  }, [addConcept]);

  return (
    <>
      {/* Compact trigger button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className={`gap-1.5 text-xs relative ${className}`}
        title="Brain Bandwidth Monitor"
      >
        <BattIcon className={`h-4 w-4 ${getBandwidthColor()}`} />
        <span className="hidden sm:inline">{bandwidth}%</span>
        {bandwidth >= 85 && (
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-destructive rounded-full animate-pulse" />
        )}
      </Button>

      {/* Expanded panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute right-0 mt-2 z-50"
          >
            <Card className="p-4 w-72 shadow-xl">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Brain className="h-4 w-4 text-primary" />
                  <span className="text-sm font-semibold">Brain Bandwidth</span>
                </div>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsOpen(false)}>
                  <X className="h-3 w-3" />
                </Button>
              </div>

              {/* Gauge */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center text-xs">
                  <span className={`font-medium ${getBandwidthColor()}`}>{getBandwidthLabel()}</span>
                  <span className="text-muted-foreground">{bandwidth}%</span>
                </div>
                <Progress value={bandwidth} className="h-3" />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="text-center p-2 rounded-lg bg-secondary/50">
                  <div className="text-lg font-bold">{session.conceptsLearned.length}</div>
                  <div className="text-[10px] text-muted-foreground">Concepts</div>
                </div>
                <div className="text-center p-2 rounded-lg bg-secondary/50">
                  <div className="text-lg font-bold">{studyMinutes}</div>
                  <div className="text-[10px] text-muted-foreground">Minutes</div>
                </div>
                <div className="text-center p-2 rounded-lg bg-secondary/50">
                  <div className="text-lg font-bold">{session.breaksTaken}</div>
                  <div className="text-[10px] text-muted-foreground">Breaks</div>
                </div>
              </div>

              {/* Recent concepts */}
              {session.conceptsLearned.length > 0 && (
                <div className="mb-3">
                  <p className="text-[10px] font-medium text-muted-foreground mb-1">Recent concepts:</p>
                  <div className="flex flex-wrap gap-1">
                    {session.conceptsLearned.slice(-4).map((c, i) => (
                      <span key={i} className="text-[10px] px-1.5 py-0.5 bg-primary/10 text-primary rounded-full truncate max-w-[100px]">
                        {c}
                      </span>
                    ))}
                    {session.conceptsLearned.length > 4 && (
                      <span className="text-[10px] px-1.5 py-0.5 bg-muted text-muted-foreground rounded-full">
                        +{session.conceptsLearned.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1 text-xs h-7" onClick={takeBreak}>
                  <Coffee className="h-3 w-3 mr-1" />
                  Take Break
                </Button>
                <Button size="sm" variant="outline" className="flex-1 text-xs h-7" onClick={resetSession}>
                  <Zap className="h-3 w-3 mr-1" />
                  New Session
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Break suggestion toast */}
      <AnimatePresence>
        {showBreakSuggestion && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 right-4 z-50"
          >
            <Card className="p-4 w-72 shadow-2xl border-l-4 border-l-warning">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-warning/20 flex items-center justify-center shrink-0">
                  <Brain className="h-4 w-4 text-warning" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold mb-1">Brain getting full! 🧠</p>
                  <p className="text-xs text-muted-foreground mb-2">
                    You've absorbed {session.conceptsLearned.length} concepts. A short break helps consolidate memory.
                  </p>
                  <div className="flex gap-2">
                    <Button size="sm" className="text-xs h-7" onClick={takeBreak}>
                      <Coffee className="h-3 w-3 mr-1" />
                      5-min break
                    </Button>
                    <Button size="sm" variant="ghost" className="text-xs h-7" onClick={() => setShowBreakSuggestion(false)}>
                      Dismiss
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
