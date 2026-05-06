import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Lock, Star, Flame, BookOpen, Brain, Zap, Clock, Target, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, useReducedMotion } from 'framer-motion';

interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  requirement: string;
  color: string;
}

const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first-lesson', title: 'First Steps', description: 'Complete your first lesson', icon: BookOpen, requirement: 'lessons >= 1', color: 'text-success' },
  { id: 'streak-3', title: 'On Fire', description: '3-day study streak', icon: Flame, requirement: 'streak >= 3', color: 'text-accent-foreground' },
  { id: 'streak-7', title: 'Week Warrior', description: '7-day study streak', icon: Flame, requirement: 'streak >= 7', color: 'text-primary' },
  { id: 'streak-30', title: 'Monthly Master', description: '30-day study streak', icon: Trophy, requirement: 'streak >= 30', color: 'text-primary' },
  { id: 'lessons-10', title: 'Knowledge Seeker', description: 'Complete 10 lessons', icon: Brain, requirement: 'lessons >= 10', color: 'text-primary' },
  { id: 'lessons-50', title: 'Scholar', description: 'Complete 50 lessons', icon: Star, requirement: 'lessons >= 50', color: 'text-accent-foreground' },
  { id: 'lessons-100', title: 'Professor', description: 'Complete 100 lessons', icon: Award, requirement: 'lessons >= 100', color: 'text-primary' },
  { id: 'speed-demon', title: 'Speed Demon', description: 'Finish a lesson in under 3 minutes', icon: Zap, requirement: 'speed <= 3', color: 'text-accent-foreground' },
  { id: 'night-owl', title: 'Night Owl', description: 'Study after 11 PM', icon: Clock, requirement: 'hour >= 23', color: 'text-muted-foreground' },
  { id: 'early-bird', title: 'Early Bird', description: 'Study before 7 AM', icon: Clock, requirement: 'hour < 7', color: 'text-accent-foreground' },
  { id: 'perfect-quiz', title: 'Perfect Score', description: 'Get 100% on a practice quiz', icon: Target, requirement: 'quiz_score == 100', color: 'text-success' },
  { id: 'daily-5', title: 'Daily Five', description: 'Complete 5 daily challenges', icon: Flame, requirement: 'daily >= 5', color: 'text-primary' },
];

export default function AchievementBadges({ className }: { className?: string }) {
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const stored = localStorage.getItem('sundevil_achievements');
    if (stored) setUnlocked(new Set(JSON.parse(stored)));

    // Auto-unlock time-based achievements
    const hour = new Date().getHours();
    const newUnlocks = new Set(unlocked);
    if (hour >= 23) newUnlocks.add('night-owl');
    if (hour < 7) newUnlocks.add('early-bird');
    if (newUnlocks.size > unlocked.size) {
      setUnlocked(newUnlocks);
      localStorage.setItem('sundevil_achievements', JSON.stringify([...newUnlocks]));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const unlockedCount = ACHIEVEMENTS.filter(a => unlocked.has(a.id)).length;

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <Award className="h-5 w-5 text-accent" />
            Achievements
          </CardTitle>
          <Badge variant="outline" className="text-xs">
            {unlockedCount}/{ACHIEVEMENTS.length}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {ACHIEVEMENTS.map((achievement, i) => {
            const isUnlocked = unlocked.has(achievement.id);
            const Icon = achievement.icon;
            return (
              <motion.div
                key={achievement.id}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
                animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                transition={{ delay: prefersReducedMotion ? 0 : i * 0.03 }}
                className={cn(
                  "flex flex-col items-center gap-1.5 p-3 rounded-xl border text-center transition-all group cursor-default",
                  isUnlocked 
                    ? "bg-card border-primary/20 hover:border-primary/40 hover:shadow-sm" 
                    : "bg-muted/30 border-border/40 opacity-50"
                )}
                title={`${achievement.title}: ${achievement.description}`}
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100",
                  isUnlocked ? "bg-primary/10" : "bg-muted"
                )}>
                  {isUnlocked ? (
                    <Icon className={cn("h-5 w-5", achievement.color)} />
                  ) : (
                    <Lock className="h-4 w-4 text-muted-foreground/50" />
                  )}
                </div>
                <span className="text-[11px] font-medium leading-tight">{achievement.title}</span>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
