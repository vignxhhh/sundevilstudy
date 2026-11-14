import { Lightbulb } from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sun, Moon, Sunrise, Sunset, Brain, Clock, RotateCcw } from 'lucide-react';

interface StudySession {
  hour: number;
  date: string;
  duration: number; // minutes
}

const STORAGE_KEY = 'chronotype_sessions';

const ChronotypeOptimizer = ({ className }: { className?: string }) => {
  const [sessions, setSessions] = useState<StudySession[]>(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch { return []; }
  });

  // Record current session
  useEffect(() => {
    const now = new Date();
    const session: StudySession = {
      hour: now.getHours(),
      date: now.toISOString().split('T')[0],
      duration: 1,
    };
    const updated = [...sessions, session].slice(-100);
    setSessions(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const analysis = useMemo(() => {
    if (sessions.length < 3) return null;

    const hourCounts: Record<number, number> = {};
    sessions.forEach(s => {
      hourCounts[s.hour] = (hourCounts[s.hour] || 0) + 1;
    });

    const peakHour = Object.entries(hourCounts).sort(([,a], [,b]) => b - a)[0];
    const peakH = parseInt(peakHour?.[0] || '10');

    let type: 'early-bird' | 'night-owl' | 'afternoon' | 'balanced';
    if (peakH >= 5 && peakH < 10) type = 'early-bird';
    else if (peakH >= 22 || peakH < 5) type = 'night-owl';
    else if (peakH >= 13 && peakH < 17) type = 'afternoon';
    else type = 'balanced';

    const morningCount = sessions.filter(s => s.hour >= 5 && s.hour < 12).length;
    const afternoonCount = sessions.filter(s => s.hour >= 12 && s.hour < 18).length;
    const eveningCount = sessions.filter(s => s.hour >= 18 && s.hour < 22).length;
    const nightCount = sessions.filter(s => s.hour >= 22 || s.hour < 5).length;

    return { type, peakHour: peakH, morningCount, afternoonCount, eveningCount, nightCount, hourCounts };
  }, [sessions]);

  const typeConfig = {
    'early-bird': { icon: Sunrise, label: 'Early Bird', color: 'text-primary', tip: 'Tackle hard topics before 10 AM when your focus peaks' },
    'night-owl': { icon: Moon, label: 'Night Owl', color: 'text-primary', tip: 'Your brain peaks late — save complex problems for after 9 PM' },
    'afternoon': { icon: Sun, label: 'Afternoon Scholar', color: 'text-primary', tip: 'Post-lunch is your power zone. Block 1-5 PM for deep work' },
    'balanced': { icon: Clock, label: 'Flexible Learner', color: 'text-success', tip: 'You study at varied times — try to build consistency for better retention' },
  };

  const config = analysis ? typeConfig[analysis.type] : null;

  const hourBars = useMemo(() => {
    if (!analysis) return [];
    const max = Math.max(...Object.values(analysis.hourCounts), 1);
    return Array.from({ length: 24 }, (_, h) => ({
      hour: h,
      count: analysis.hourCounts[h] || 0,
      height: ((analysis.hourCounts[h] || 0) / max) * 100,
      isPeak: h === analysis.peakHour,
    }));
  }, [analysis]);

  if (!analysis || !config) {
    return (
      <Card className={`p-4 ${className}`}>
        <div className="flex items-center gap-2 mb-2">
          <Brain className="h-4 w-4 text-primary" />
          <h4 className="text-sm font-semibold">Chronotype Optimizer</h4>
        </div>
        <p className="text-xs text-muted-foreground">
          Keep studying! We need a few more sessions to detect your optimal study times.
        </p>
      </Card>
    );
  }

  const Icon = config.icon;

  return (
    <Card className={`p-4 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Icon className={`h-5 w-5 ${config.color}`} />
          <div>
            <h4 className="text-sm font-semibold">Your Chronotype</h4>
            <Badge variant="secondary" className="text-[10px] mt-0.5">{config.label}</Badge>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => {
          localStorage.removeItem(STORAGE_KEY);
          setSessions([]);
        }}>
          <RotateCcw className="h-3 w-3" />
        </Button>
      </div>

      {/* Activity chart */}
      <div className="flex items-end gap-px h-12 mb-2">
        {hourBars.map(bar => (
          <div
            key={bar.hour}
            className={`flex-1 rounded-t-sm transition-all ${bar.isPeak ? 'bg-primary' : bar.count > 0 ? 'bg-primary/30' : 'bg-muted/50'}`}
            style={{ height: `${Math.max(bar.height, 4)}%` }}
            title={`${bar.hour}:00 — ${bar.count} sessions`}
          />
        ))}
      </div>
      <div className="flex justify-between text-[9px] text-muted-foreground mb-3">
        <span>12am</span><span>6am</span><span>12pm</span><span>6pm</span><span>11pm</span>
      </div>

      {/* Distribution */}
      <div className="grid grid-cols-4 gap-1.5 mb-3">
        {[
          { label: 'Morning', count: analysis.morningCount, icon: <Sunrise className="h-3.5 w-3.5 mx-auto" /> },
          { label: 'Afternoon', count: analysis.afternoonCount, icon: <Sun className="h-3.5 w-3.5 mx-auto" /> },
          { label: 'Evening', count: analysis.eveningCount, icon: <Sunset className="h-3.5 w-3.5 mx-auto" /> },
          { label: 'Night', count: analysis.nightCount, icon: <Moon className="h-3.5 w-3.5 mx-auto" /> },
        ].map(p => (
          <div key={p.label} className="text-center p-1.5 rounded bg-muted/50">
            <div className="text-xs flex justify-center">{p.icon}</div>
            <p className="text-xs font-bold">{p.count}</p>
            <p className="text-[9px] text-muted-foreground">{p.label}</p>
          </div>
        ))}
      </div>

      <p className="text-xs text-muted-foreground bg-primary/5 p-2.5 rounded-lg border border-primary/10">
        <Lightbulb className="inline h-3.5 w-3.5 mr-1 text-accent" />{config.tip}
      </p>
    </Card>
  );
};

export default ChronotypeOptimizer;
