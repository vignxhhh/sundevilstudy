import { useNavigate } from 'react-router-dom';
import { useCourseProgress } from '@/hooks/useSessionPersistence';
import { courses } from '@/data/courses';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, 
  ChevronRight, 
  BookOpen, 
  PlayCircle,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface ContinueStudyingProps {
  className?: string;
  maxItems?: number;
}

const ContinueStudying = ({ className, maxItems = 3 }: ContinueStudyingProps) => {
  const { recentCourses } = useCourseProgress();
  const navigate = useNavigate();

  if (recentCourses.length === 0) return null;

  const getCourseMeta = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return null;

    const totalLessons = course.chapters.reduce((acc, ch) => 
      acc + ch.topics.reduce((a, t) => a + t.lessons.length, 0), 0);

    return { course, totalLessons };
  };

  const handleContinue = (courseId: string) => {
    navigate(`/course/${courseId}`);
  };

  const displayedCourses = recentCourses.slice(0, maxItems);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("bg-card rounded-2xl border p-6", className)}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <PlayCircle className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">Continue Where You Left Off</h3>
            <p className="text-sm text-muted-foreground">Pick up right where you stopped</p>
          </div>
        </div>
        <Sparkles className="h-5 w-5 text-accent" />
      </div>

      <div className="space-y-3">
        <AnimatePresence>
          {displayedCourses.map((progress, index) => {
            const meta = getCourseMeta(progress.courseId);
            if (!meta) return null;

            const { course, totalLessons } = meta;
            const completedCount = progress.completedLessons.length;
            const progressPercent = Math.round((completedCount / totalLessons) * 100);
            const timeAgo = formatDistanceToNow(progress.lastVisited, { addSuffix: true });

            return (
              <motion.div
                key={progress.courseId}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <button
                  onClick={() => handleContinue(progress.courseId)}
                  className="w-full flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-all duration-300 text-left group-hover:shadow-md"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold shrink-0">
                    <BookOpen className="h-6 w-6" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium truncate">{course.title}</span>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                      <span className="font-mono">{course.code}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {timeAgo}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={progressPercent} className="h-1.5 flex-1" />
                      <span className="text-xs font-medium text-muted-foreground">
                        {progressPercent}%
                      </span>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {recentCourses.length > maxItems && (
        <Button 
          variant="ghost" 
          className="w-full mt-4 gap-2"
          onClick={() => navigate('/courses')}
        >
          View All Courses
          <ChevronRight className="h-4 w-4" />
        </Button>
      )}
    </motion.div>
  );
};

export default ContinueStudying;
