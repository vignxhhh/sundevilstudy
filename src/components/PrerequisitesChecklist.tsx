import { motion } from 'framer-motion';
import { AlertTriangle, ExternalLink, CheckSquare } from 'lucide-react';
import { Chapter, Topic } from '@/types/course';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface PrerequisitesChecklistProps {
  chapter: Chapter;
  topic: Topic;
  allTopics: { topic: Topic; chapter: Chapter }[];
  onNavigateToTopic?: (topicId: string) => void;
}

/**
 * Shows prerequisite topics that should be understood before this section.
 * Auto-generates from prior topics in the same chapter + prior chapters.
 */
const PrerequisitesChecklist = ({ chapter, topic, allTopics, onNavigateToTopic }: PrerequisitesChecklistProps) => {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  // Find prerequisites: all topics before this one in sequence
  const currentTopicIndex = allTopics.findIndex(t => t.topic.id === topic.id);
  const prerequisites = allTopics
    .slice(Math.max(0, currentTopicIndex - 3), currentTopicIndex)
    .map(t => ({
      id: t.topic.id,
      title: t.topic.title,
      number: t.topic.number,
      chapterTitle: t.chapter.title,
    }));

  if (prerequisites.length === 0) return null;

  const toggleCheck = (id: string) => {
    setCheckedItems(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const allChecked = prerequisites.every(p => checkedItems.has(p.id));

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "rounded-xl p-5 border transition-colors",
        allChecked
          ? "bg-green-500/5 border-green-500/20"
          : "bg-amber-500/5 border-amber-500/20"
      )}
    >
      <div className="flex items-center gap-2 mb-3">
        <AlertTriangle className={cn("h-5 w-5", allChecked ? "text-green-500" : "text-amber-500")} />
        <h3 className="font-bold text-lg">
          {allChecked ? "Prerequisites ✓" : "Before You Start"}
        </h3>
      </div>
      <p className="text-sm text-muted-foreground mb-3">
        Make sure you understand these concepts:
      </p>
      <ul className="space-y-2">
        {prerequisites.map((prereq) => (
          <li key={prereq.id} className="flex items-center gap-3">
            <button
              onClick={() => toggleCheck(prereq.id)}
              className={cn(
                "h-5 w-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors",
                checkedItems.has(prereq.id)
                  ? "bg-primary border-primary text-primary-foreground"
                  : "border-muted-foreground/40"
              )}
            >
              {checkedItems.has(prereq.id) && <CheckSquare className="h-3.5 w-3.5" />}
            </button>
            <span className={cn(
              "text-sm flex-1",
              checkedItems.has(prereq.id) && "line-through text-muted-foreground"
            )}>
              {prereq.number} — {prereq.title}
            </span>
            {onNavigateToTopic && (
              <button
                onClick={() => onNavigateToTopic(prereq.id)}
                className="text-primary hover:text-primary/80 transition-colors"
                title="Review this topic"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            )}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export default PrerequisitesChecklist;
