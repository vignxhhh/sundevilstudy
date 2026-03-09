import { motion } from 'framer-motion';
import { ArrowRight, Link2 } from 'lucide-react';
import { Topic, Chapter } from '@/types/course';
import { cn } from '@/lib/utils';

interface RelatedConceptsProps {
  currentTopic: Topic;
  allTopics: { topic: Topic; chapter: Chapter }[];
  onNavigateToTopic?: (topicId: string) => void;
}

/**
 * Shows 3-5 related/adjacent topics at the bottom of a lesson.
 */
const RelatedConcepts = ({ currentTopic, allTopics, onNavigateToTopic }: RelatedConceptsProps) => {
  const currentIndex = allTopics.findIndex(t => t.topic.id === currentTopic.id);

  // Pick up to 2 previous + 3 next topics (excluding current)
  const related = [
    ...allTopics.slice(Math.max(0, currentIndex - 2), currentIndex),
    ...allTopics.slice(currentIndex + 1, currentIndex + 4),
  ].slice(0, 5);

  if (related.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="mt-8"
    >
      <div className="flex items-center gap-2 mb-4">
        <Link2 className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-bold">Related Concepts</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {related.map((item) => {
          const isAfter = allTopics.indexOf(item) > currentIndex;
          return (
            <button
              key={item.topic.id}
              onClick={() => onNavigateToTopic?.(item.topic.id)}
              className={cn(
                "text-left p-4 rounded-xl border bg-card hover:bg-accent/50 transition-all group",
                "hover:border-primary/30 hover:shadow-sm"
              )}
            >
              <div className="text-xs text-muted-foreground mb-1 font-mono">
                {item.topic.number} · {item.chapter.title}
              </div>
              <div className="font-medium text-sm flex items-center gap-1.5">
                {item.topic.title}
                <ArrowRight className="h-3.5 w-3.5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {isAfter ? "Next up" : "Review"} · {item.topic.lessons.length} lesson{item.topic.lessons.length !== 1 ? 's' : ''}
              </div>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default RelatedConcepts;
