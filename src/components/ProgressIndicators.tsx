import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle, Circle, Clock, Trophy, TrendingUp, Target } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { Course } from '@/types/course';

// Circular Progress Ring
interface CircularProgressProps {
  value: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
  strokeWidth?: number;
  color?: string;
}

export const CircularProgress = ({
  value,
  size = 'md',
  showLabel = true,
  className,
  strokeWidth = 4,
  color = 'stroke-primary'
}: CircularProgressProps) => {
  const prefersReducedMotion = useReducedMotion();
  const sizes = {
    sm: { width: 40, fontSize: 'text-xs' },
    md: { width: 64, fontSize: 'text-sm' },
    lg: { width: 96, fontSize: 'text-lg' },
  };

  const { width, fontSize } = sizes[size];
  const radius = (width - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      <svg width={width} height={width} className="transform -rotate-90">
        <circle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          className="stroke-muted"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <motion.circle
          cx={width / 2}
          cy={width / 2}
          r={radius}
          className={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: prefersReducedMotion ? offset : circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: prefersReducedMotion ? 0 : 1, ease: "easeOut" }}
        />
      </svg>
      {showLabel && (
        <span className={cn("absolute font-semibold", fontSize)}>
          {Math.round(value)}%
        </span>
      )}
    </div>
  );
};

// Linear Progress with Label
interface LinearProgressProps {
  value: number;
  label?: string;
  showPercentage?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const LinearProgress = ({
  value,
  label,
  showPercentage = true,
  className,
  size = 'md'
}: LinearProgressProps) => {
  const prefersReducedMotion = useReducedMotion();
  const heights = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
  };

  return (
    <div className={cn("space-y-1", className)}>
      {(label || showPercentage) && (
        <div className="flex items-center justify-between text-sm">
          {label && <span className="text-muted-foreground">{label}</span>}
          {showPercentage && <span className="font-medium">{Math.round(value)}%</span>}
        </div>
      )}
      <div className={cn("relative overflow-hidden rounded-full bg-muted", heights[size])}>
        <motion.div
          className="h-full bg-primary rounded-full"
          initial={{ width: prefersReducedMotion ? `${value}%` : 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

// Course Progress Card
interface CourseProgressCardProps {
  course: Course;
  completedLessons: Set<string>;
  className?: string;
}

export const CourseProgressCard = ({ 
  course, 
  completedLessons,
  className 
}: CourseProgressCardProps) => {
  const stats = useMemo(() => {
    let totalLessons = 0;
    let completed = 0;

    course.chapters.forEach(chapter => {
      chapter.topics.forEach(topic => {
        topic.lessons.forEach(lesson => {
          totalLessons++;
          if (completedLessons.has(lesson.id)) {
            completed++;
          }
        });
      });
    });

    return {
      totalLessons,
      completed,
      progress: totalLessons > 0 ? (completed / totalLessons) * 100 : 0,
      chaptersTotal: course.chapters.length,
    };
  }, [course, completedLessons]);

  return (
    <div className={cn("p-4 rounded-xl border bg-card", className)}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-medium">{course.title}</h3>
          <p className="text-sm text-muted-foreground">{course.code}</p>
        </div>
        <CircularProgress value={stats.progress} size="sm" />
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-sm">
        <div className="p-2 rounded-lg bg-muted/50">
          <div className="font-semibold">{stats.completed}</div>
          <div className="text-xs text-muted-foreground">Completed</div>
        </div>
        <div className="p-2 rounded-lg bg-muted/50">
          <div className="font-semibold">{stats.totalLessons - stats.completed}</div>
          <div className="text-xs text-muted-foreground">Remaining</div>
        </div>
        <div className="p-2 rounded-lg bg-muted/50">
          <div className="font-semibold">{stats.chaptersTotal}</div>
          <div className="text-xs text-muted-foreground">Chapters</div>
        </div>
      </div>
    </div>
  );
};

// Topic Progress List
interface TopicProgressListProps {
  topics: { id: string; title: string; number: string; lessonCount: number; completedCount: number }[];
  className?: string;
}

export const TopicProgressList = ({ topics, className }: TopicProgressListProps) => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <div className={cn("space-y-2", className)}>
      {topics.map((topic) => {
        const progress = topic.lessonCount > 0 
          ? (topic.completedCount / topic.lessonCount) * 100 
          : 0;
        const isComplete = progress === 100;

        return (
          <motion.div
            key={topic.id}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -10 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.15 : 0.3 }}
            className={cn(
              "flex items-center gap-3 p-3 rounded-lg border transition-colors",
              isComplete ? "bg-green-500/10 border-green-500/30" : "bg-card"
            )}
          >
            {isComplete ? (
              <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
            ) : (
              <Circle className="h-5 w-5 text-muted-foreground shrink-0" />
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium truncate">
                  {topic.number} {topic.title}
                </span>
                <span className="text-xs text-muted-foreground">
                  {topic.completedCount}/{topic.lessonCount}
                </span>
              </div>
              <Progress value={progress} className="h-1 mt-1" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

// Achievement Badge
interface AchievementBadgeProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  isUnlocked: boolean;
  progress?: number;
  className?: string;
}

export const AchievementBadge = ({
  icon,
  title,
  description,
  isUnlocked,
  progress,
  className
}: AchievementBadgeProps) => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
      className={cn(
        "relative p-4 rounded-xl border transition-all",
        isUnlocked 
          ? "bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-amber-500/30" 
          : "bg-muted/50 opacity-60",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center",
          isUnlocked ? "bg-amber-500/20 text-amber-500" : "bg-muted text-muted-foreground"
        )}>
          {icon}
        </div>
        <div className="flex-1">
          <h4 className="font-medium">{title}</h4>
          <p className="text-xs text-muted-foreground">{description}</p>
          {!isUnlocked && progress !== undefined && (
            <div className="mt-2">
              <Progress value={progress} className="h-1" />
              <span className="text-xs text-muted-foreground mt-1">
                {Math.round(progress)}% complete
              </span>
            </div>
          )}
        </div>
        {isUnlocked && (
          <Trophy className="h-5 w-5 text-amber-500" />
        )}
      </div>
    </motion.div>
  );
};

// Stats Card Grid
interface StatsCardProps {
  stats: {
    label: string;
    value: string | number;
    change?: number;
    icon: React.ReactNode;
  }[];
  className?: string;
}

export const StatsCardGrid = ({ stats, className }: StatsCardProps) => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <div className={cn("grid grid-cols-2 lg:grid-cols-4 gap-4", className)}>
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ delay: prefersReducedMotion ? 0 : i * 0.1, duration: prefersReducedMotion ? 0.15 : 0.3 }}
          className="p-4 rounded-xl border bg-card"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-muted-foreground">{stat.icon}</span>
            {stat.change !== undefined && (
              <span className={cn(
                "text-xs font-medium flex items-center gap-1",
                stat.change >= 0 ? "text-green-500" : "text-red-500"
              )}>
                <TrendingUp className={cn("h-3 w-3", stat.change < 0 && "rotate-180")} />
                {Math.abs(stat.change)}%
              </span>
            )}
          </div>
          <div className="text-2xl font-bold">{stat.value}</div>
          <div className="text-xs text-muted-foreground">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
};

// Milestone Progress
interface MilestoneProgressProps {
  milestones: {
    label: string;
    value: number;
    completed: boolean;
  }[];
  currentValue: number;
  className?: string;
}

export const MilestoneProgress = ({ milestones, currentValue, className }: MilestoneProgressProps) => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <div className={cn("relative", className)}>
      {/* Progress line */}
      <div className="absolute top-4 left-0 right-0 h-1 bg-muted rounded-full">
        <motion.div
          className="h-full bg-primary rounded-full"
          initial={{ width: prefersReducedMotion ? `${Math.min((currentValue / Math.max(...milestones.map(m => m.value))) * 100, 100)}%` : 0 }}
          animate={{ 
            width: `${Math.min((currentValue / Math.max(...milestones.map(m => m.value))) * 100, 100)}%` 
          }}
          transition={{ duration: prefersReducedMotion ? 0 : 1 }}
        />
      </div>

      {/* Milestone markers */}
      <div className="relative flex justify-between">
        {milestones.map((milestone, i) => {
          const position = (milestone.value / Math.max(...milestones.map(m => m.value))) * 100;
          
          return (
            <div
              key={i}
              className="flex flex-col items-center"
              style={{ position: 'absolute', left: `${position}%`, transform: 'translateX(-50%)' }}
            >
              <motion.div
                initial={{ scale: prefersReducedMotion ? 1 : 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: prefersReducedMotion ? 0 : i * 0.2 }}
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center border-2 z-10",
                  milestone.completed
                    ? "bg-primary border-primary text-primary-foreground"
                    : "bg-background border-muted-foreground/30"
                )}
              >
                {milestone.completed ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  <Target className="h-4 w-4" />
                )}
              </motion.div>
              <span className="mt-2 text-xs text-center whitespace-nowrap">{milestone.label}</span>
              <span className="text-xs text-muted-foreground">{milestone.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default {
  CircularProgress,
  LinearProgress,
  CourseProgressCard,
  TopicProgressList,
  AchievementBadge,
  StatsCardGrid,
  MilestoneProgress,
};
