import { useEffect, useState } from 'react';
import { Flame, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useStudyProgress } from '@/hooks/useStudyProgress';
import { cn } from '@/lib/utils';

interface StudyStreakBannerProps {
  onDismiss?: () => void;
  className?: string;
}

const StudyStreakBanner = ({ onDismiss, className }: StudyStreakBannerProps) => {
  const { progress } = useStudyProgress();
  const [isVisible, setIsVisible] = useState(false);
  const [flames, setFlames] = useState<number[]>([]);
  
  useEffect(() => {
    // Animate in after mount
    setTimeout(() => setIsVisible(true), 100);
    
    // Create flame particles
    const flameCount = Math.min(progress.studyStreak, 10);
    setFlames(Array.from({ length: flameCount }, (_, i) => i));
  }, [progress.studyStreak]);
  
  const getMessage = () => {
    if (progress.studyStreak === 0) return "Start your streak today!";
    if (progress.studyStreak === 1) return "Great start! Day 1 complete!";
    if (progress.studyStreak < 7) return `${progress.studyStreak} days strong! Keep going!`;
    if (progress.studyStreak < 30) return `${progress.studyStreak} day streak! You're on fire! 🔥`;
    return `${progress.studyStreak} days! Legendary dedication! 🏆`;
  };
  
  const getStreakColor = () => {
    if (progress.studyStreak >= 30) return 'from-amber-500 to-orange-600';
    if (progress.studyStreak >= 7) return 'from-orange-400 to-red-500';
    if (progress.studyStreak >= 3) return 'from-yellow-400 to-orange-500';
    return 'from-primary to-accent';
  };

  return (
    <div 
      className={cn(
        "relative overflow-hidden rounded-2xl p-4 transition-all duration-500",
        `bg-gradient-to-r ${getStreakColor()}`,
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4",
        className
      )}
    >
      {/* Animated flame particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {flames.map((i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${10 + (i * 10)}%`,
              bottom: '-10px',
              animationDelay: `${i * 0.2}s`,
              animationDuration: `${2 + Math.random()}s`,
            }}
          >
            <Flame className="h-6 w-6 text-white/20" />
          </div>
        ))}
      </div>
      
      <div className="relative flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Flame className="h-8 w-8 text-white animate-pulse" />
            </div>
            {progress.studyStreak > 0 && (
              <span className="absolute -top-1 -right-1 w-6 h-6 bg-white text-primary text-xs font-bold rounded-full flex items-center justify-center shadow-lg">
                {progress.studyStreak > 99 ? '99+' : progress.studyStreak}
              </span>
            )}
          </div>
          
          <div className="text-white">
            <h3 className="font-bold text-lg">{getMessage()}</h3>
            <p className="text-white/80 text-sm">
              {progress.studyStreak === 0 
                ? "Complete a lesson to start your streak" 
                : "Study daily to maintain your streak"}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="secondary" 
            className="bg-white/20 hover:bg-white/30 text-white border-0 backdrop-blur-sm"
          >
            Study Now
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
          
          {onDismiss && (
            <button 
              onClick={onDismiss}
              className="p-2 rounded-full hover:bg-white/20 transition-colors text-white/80 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudyStreakBanner;
