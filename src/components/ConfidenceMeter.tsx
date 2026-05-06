import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { 
  Gauge, 
  Brain, 
  Clock, 
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  ChevronRight
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface TopicConfidence {
  topicId: string;
  lastReview: number;
  correctAnswers: number;
  totalAttempts: number;
  lastScore: number;
  reviewCount: number;
}

interface ConfidenceMeterProps {
  topicId: string;
  topicTitle: string;
  className?: string;
  compact?: boolean;
}

const STORAGE_KEY = 'sundevil_confidence_data';

// Calculate confidence score based on various factors
const calculateConfidence = (data: TopicConfidence): number => {
  const now = Date.now();
  const daysSinceReview = (now - data.lastReview) / (1000 * 60 * 60 * 24);
  
  // Accuracy factor (0-40 points)
  const accuracy = data.totalAttempts > 0 
    ? (data.correctAnswers / data.totalAttempts) * 40 
    : 0;
  
  // Recency factor (0-30 points) - decays over 7 days
  const recency = Math.max(0, 30 - (daysSinceReview * 4));
  
  // Review frequency factor (0-20 points)
  const frequency = Math.min(20, data.reviewCount * 4);
  
  // Last score factor (0-10 points)
  const lastScoreBonus = (data.lastScore / 100) * 10;
  
  return Math.round(Math.min(100, accuracy + recency + frequency + lastScoreBonus));
};

// Get confidence level description
const getConfidenceLevel = (score: number): {
  level: string;
  color: string;
  bgColor: string;
  description: string;
  icon: React.ReactNode;
} => {
  if (score >= 80) {
    return {
      level: 'Mastered',
      color: 'text-green-500',
      bgColor: 'bg-green-500',
      description: 'Excellent! You\'ve mastered this topic.',
      icon: <CheckCircle className="h-5 w-5" />
    };
  }
  if (score >= 60) {
    return {
      level: 'Confident',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500',
      description: 'Good understanding. Keep practicing!',
      icon: <TrendingUp className="h-5 w-5" />
    };
  }
  if (score >= 40) {
    return {
      level: 'Learning',
      color: 'text-amber-500',
      bgColor: 'bg-amber-500',
      description: 'Making progress. Review key concepts.',
      icon: <Brain className="h-5 w-5" />
    };
  }
  if (score >= 20) {
    return {
      level: 'Needs Review',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500',
      description: 'Time for a refresher on this topic.',
      icon: <Clock className="h-5 w-5" />
    };
  }
  return {
    level: 'Start Learning',
    color: 'text-red-500',
    bgColor: 'bg-red-500',
    description: 'Begin studying this topic to build confidence.',
    icon: <AlertTriangle className="h-5 w-5" />
  };
};

export const useConfidenceMeter = (topicId: string) => {
  const [data, setData] = useState<TopicConfidence | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const allData: Record<string, TopicConfidence> = JSON.parse(stored);
      setData(allData[topicId] || null);
    }
  }, [topicId]);

  const updateConfidence = (correct: boolean, score: number) => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const allData: Record<string, TopicConfidence> = stored ? JSON.parse(stored) : {};
    
    const current = allData[topicId] || {
      topicId,
      lastReview: Date.now(),
      correctAnswers: 0,
      totalAttempts: 0,
      lastScore: 0,
      reviewCount: 0
    };

    const updated: TopicConfidence = {
      ...current,
      lastReview: Date.now(),
      correctAnswers: current.correctAnswers + (correct ? 1 : 0),
      totalAttempts: current.totalAttempts + 1,
      lastScore: score,
      reviewCount: current.reviewCount + 1
    };

    allData[topicId] = updated;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allData));
    setData(updated);
  };

  const confidence = data ? calculateConfidence(data) : 0;
  const level = getConfidenceLevel(confidence);

  return { data, confidence, level, updateConfidence };
};

const ConfidenceMeter = ({ topicId, topicTitle, className, compact = false }: ConfidenceMeterProps) => {
  const { data, confidence, level } = useConfidenceMeter(topicId);
  const prefersReducedMotion = useReducedMotion();

  const daysSinceReview = data 
    ? Math.floor((Date.now() - data.lastReview) / (1000 * 60 * 60 * 24))
    : null;

  if (compact) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <div className={cn("w-8 h-8 rounded-full flex items-center justify-center", level.bgColor + '/10', level.color)}>
          <Gauge className="h-4 w-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium">{level.level}</span>
            <span className="text-xs text-muted-foreground">{confidence}%</span>
          </div>
          <Progress value={confidence} className="h-1 mt-1" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.15 : 0.3 }}
      className={cn(
        "p-4 rounded-xl border bg-card",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", level.bgColor + '/10', level.color)}>
            <Gauge className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-semibold">Confidence Meter</h3>
            <p className="text-sm text-muted-foreground">{topicTitle}</p>
          </div>
        </div>
        <div className={cn("text-2xl font-bold", level.color)}>
          {confidence}%
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className={cn("font-medium flex items-center gap-1", level.color)}>
            {level.icon}
            {level.level}
          </span>
          {daysSinceReview !== null && (
            <span className="text-xs text-muted-foreground">
              Last reviewed: {daysSinceReview === 0 ? 'Today' : `${daysSinceReview} days ago`}
            </span>
          )}
        </div>
        <div className="h-3 rounded-full bg-muted overflow-hidden">
          <motion.div
            initial={{ width: prefersReducedMotion ? `${confidence}%` : 0 }}
            animate={{ width: `${confidence}%` }}
            transition={{ duration: prefersReducedMotion ? 0 : 1, ease: "easeOut" }}
            className={cn("h-full rounded-full", level.bgColor)}
          />
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-4">{level.description}</p>

      {/* Stats */}
      {data && (
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2 rounded-lg bg-muted/50">
            <div className="text-lg font-bold">{data.reviewCount}</div>
            <div className="text-xs text-muted-foreground">Reviews</div>
          </div>
          <div className="p-2 rounded-lg bg-muted/50">
            <div className="text-lg font-bold">
              {data.totalAttempts > 0 
                ? Math.round((data.correctAnswers / data.totalAttempts) * 100)
                : 0}%
            </div>
            <div className="text-xs text-muted-foreground">Accuracy</div>
          </div>
          <div className="p-2 rounded-lg bg-muted/50">
            <div className="text-lg font-bold">{data.lastScore}%</div>
            <div className="text-xs text-muted-foreground">Last Score</div>
          </div>
        </div>
      )}

      {!data && (
        <div className="text-center py-4 text-sm text-muted-foreground">
          <Brain className="h-8 w-8 mx-auto mb-2 opacity-50" />
          <p>Complete practice questions to build your confidence score</p>
        </div>
      )}
    </motion.div>
  );
};

// Mini confidence indicator for topic lists
interface MiniConfidenceProps {
  topicId: string;
  className?: string;
}

export const MiniConfidence = ({ topicId, className }: MiniConfidenceProps) => {
  const { confidence, level } = useConfidenceMeter(topicId);

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className={cn("w-2 h-2 rounded-full", level.bgColor)} />
      <span className="text-xs text-muted-foreground">{confidence}%</span>
    </div>
  );
};

// Confidence Overview for multiple topics
interface ConfidenceOverviewProps {
  topicIds: string[];
  className?: string;
}

export const ConfidenceOverview = ({ topicIds, className }: ConfidenceOverviewProps) => {
  const [data, setData] = useState<Record<string, TopicConfidence>>({});
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setData(JSON.parse(stored));
    }
  }, []);

  const overview = useMemo(() => {
    let totalConfidence = 0;
    let mastered = 0;
    let needsReview = 0;

    topicIds.forEach(id => {
      const topicData = data[id];
      if (topicData) {
        const conf = calculateConfidence(topicData);
        totalConfidence += conf;
        if (conf >= 80) mastered++;
        if (conf < 40) needsReview++;
      }
    });

    const average = topicIds.length > 0 
      ? Math.round(totalConfidence / topicIds.length) 
      : 0;

    return { average, mastered, needsReview, total: topicIds.length };
  }, [topicIds, data]);

  const level = getConfidenceLevel(overview.average);

  return (
    <div className={cn("p-4 rounded-xl border bg-card", className)}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Overall Confidence</h3>
        <div className={cn("text-2xl font-bold", level.color)}>
          {overview.average}%
        </div>
      </div>

      <div className="h-2 rounded-full bg-muted overflow-hidden mb-4">
        <motion.div
          initial={{ width: prefersReducedMotion ? `${overview.average}%` : 0 }}
          animate={{ width: `${overview.average}%` }}
          transition={{ duration: prefersReducedMotion ? 0 : 1 }}
          className={cn("h-full rounded-full", level.bgColor)}
        />
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-sm">
        <div className="p-2 rounded-lg bg-green-500/10">
          <div className="font-bold text-green-500">{overview.mastered}</div>
          <div className="text-xs text-muted-foreground">Mastered</div>
        </div>
        <div className="p-2 rounded-lg bg-amber-500/10">
          <div className="font-bold text-amber-500">{overview.total - overview.mastered - overview.needsReview}</div>
          <div className="text-xs text-muted-foreground">Learning</div>
        </div>
        <div className="p-2 rounded-lg bg-red-500/10">
          <div className="font-bold text-red-500">{overview.needsReview}</div>
          <div className="text-xs text-muted-foreground">Review</div>
        </div>
      </div>
    </div>
  );
};

export default ConfidenceMeter;
