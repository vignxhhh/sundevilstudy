import { cn } from '@/lib/utils';
import { 
  CheckCircle2, 
  Star, 
  Flame, 
  AlertTriangle,
  BookOpen,
  Target,
  Trophy,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

interface ContentQualityBadgeProps {
  type: 'exam-ready' | 'frequently-tested' | 'must-know' | 'advanced' | 'complete' | 'in-progress' | 'high-yield';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showTooltip?: boolean;
}

const badgeConfig = {
  'exam-ready': {
    icon: CheckCircle2,
    label: 'Exam Ready',
    description: 'Complete coverage for exam preparation',
    bgColor: 'bg-success/10',
    textColor: 'text-success dark:text-success',
    borderColor: 'border-success/20',
    iconColor: 'text-success'
  },
  'frequently-tested': {
    icon: Flame,
    label: 'Frequently Tested',
    description: 'This concept appears often on exams',
    bgColor: 'bg-accent/10',
    textColor: 'text-primary dark:text-primary',
    borderColor: 'border-accent/20',
    iconColor: 'text-primary'
  },
  'must-know': {
    icon: Star,
    label: 'Must Know',
    description: 'Essential concept for this course',
    bgColor: 'bg-accent/10',
    textColor: 'text-primary dark:text-primary',
    borderColor: 'border-accent/20',
    iconColor: 'text-primary'
  },
  'advanced': {
    icon: Target,
    label: 'Advanced',
    description: 'In-depth coverage for mastery',
    bgColor: 'bg-primary/10',
    textColor: 'text-primary dark:text-primary',
    borderColor: 'border-primary/20',
    iconColor: 'text-primary'
  },
  'complete': {
    icon: Trophy,
    label: 'Complete',
    description: 'Full coverage with all study materials',
    bgColor: 'bg-primary/10',
    textColor: 'text-primary',
    borderColor: 'border-primary/20',
    iconColor: 'text-primary'
  },
  'in-progress': {
    icon: BookOpen,
    label: 'In Progress',
    description: 'Content being expanded',
    bgColor: 'bg-primary/10',
    textColor: 'text-primary dark:text-primary',
    borderColor: 'border-primary/20',
    iconColor: 'text-primary'
  },
  'high-yield': {
    icon: Sparkles,
    label: 'High Yield',
    description: 'Maximum ROI for your study time',
    bgColor: 'bg-primary/10',
    textColor: 'text-primary dark:text-primary',
    borderColor: 'border-primary/20',
    iconColor: 'text-primary'
  }
};

export const ContentQualityBadge = ({ 
  type, 
  size = 'md', 
  className,
  showTooltip = false 
}: ContentQualityBadgeProps) => {
  const config = badgeConfig[type];
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'text-[10px] px-1.5 py-0.5 gap-1',
    md: 'text-xs px-2 py-1 gap-1.5',
    lg: 'text-sm px-3 py-1.5 gap-2'
  };

  const iconSizes = {
    sm: 'h-3 w-3',
    md: 'h-3.5 w-3.5',
    lg: 'h-4 w-4'
  };

  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={cn(
        "inline-flex items-center font-medium rounded-full border",
        config.bgColor,
        config.textColor,
        config.borderColor,
        sizeClasses[size],
        className
      )}
      title={showTooltip ? config.description : undefined}
    >
      <Icon className={cn(iconSizes[size], config.iconColor)} />
      <span>{config.label}</span>
    </motion.span>
  );
};

interface ContentCompletenessProps {
  notesComplete: boolean;
  flashcardsComplete: boolean;
  practiceComplete: boolean;
  videoComplete: boolean;
  className?: string;
}

export const ContentCompleteness = ({
  notesComplete,
  flashcardsComplete,
  practiceComplete,
  videoComplete,
  className
}: ContentCompletenessProps) => {
  const items = [
    { label: 'Notes', complete: notesComplete },
    { label: 'Flashcards', complete: flashcardsComplete },
    { label: 'Practice', complete: practiceComplete },
    { label: 'Video', complete: videoComplete }
  ];

  const completedCount = items.filter(i => i.complete).length;
  const percentage = Math.round((completedCount / items.length) * 100);

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">Content Coverage</span>
        <span className="font-medium">{percentage}%</span>
      </div>
      <div className="flex gap-1">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: i * 0.1, duration: 0.3 }}
            className={cn(
              "flex-1 h-1.5 rounded-full origin-left",
              item.complete ? 'bg-primary' : 'bg-muted'
            )}
            title={item.label}
          />
        ))}
      </div>
      <div className="flex justify-between text-[10px] text-muted-foreground">
        {items.map(item => (
          <span key={item.label} className={item.complete ? 'text-primary' : ''}>
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
};

interface ExamImportanceIndicatorProps {
  level: 1 | 2 | 3 | 4 | 5;
  className?: string;
}

export const ExamImportanceIndicator = ({ level, className }: ExamImportanceIndicatorProps) => {
  const labels = ['Low', 'Below Avg', 'Average', 'High', 'Critical'];
  const colors = [
    'bg-muted',
    'bg-primary',
    'bg-accent',
    'bg-accent',
    'bg-destructive'
  ];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className="text-xs text-muted-foreground">Exam Weight:</span>
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className={cn(
              "w-2 h-4 rounded-sm",
              i <= level ? colors[level - 1] : 'bg-muted'
            )}
          />
        ))}
      </div>
      <span className={cn(
        "text-xs font-medium",
        level >= 4 ? 'text-primary' : 'text-muted-foreground'
      )}>
        {labels[level - 1]}
      </span>
    </div>
  );
};

export default ContentQualityBadge;
