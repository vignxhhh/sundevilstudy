import { useState, useEffect } from 'react';
import { Check, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

interface Topic {
  id: string;
  title: string;
  number: string;
}

interface TopicChecklistProps {
  topics: Topic[];
  courseId: string;
}

const TopicChecklist = ({ topics, courseId }: TopicChecklistProps) => {
  const [checkedTopics, setCheckedTopics] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Load from localStorage
    const saved = localStorage.getItem(`checklist-${courseId}`);
    if (saved) {
      setCheckedTopics(new Set(JSON.parse(saved)));
    }
  }, [courseId]);

  const toggleTopic = (topicId: string) => {
    const newChecked = new Set(checkedTopics);
    if (newChecked.has(topicId)) {
      newChecked.delete(topicId);
    } else {
      newChecked.add(topicId);
    }
    setCheckedTopics(newChecked);
    localStorage.setItem(`checklist-${courseId}`, JSON.stringify([...newChecked]));
  };

  const progress = topics.length > 0 ? (checkedTopics.size / topics.length) * 100 : 0;

  return (
    <div className="bg-card rounded-xl border p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Topic Checklist</h3>
        <span className="text-sm text-muted-foreground">
          {checkedTopics.size}/{topics.length} completed
        </span>
      </div>
      
      <Progress value={progress} className="h-2" />
      
      <div className="space-y-2 max-h-64 overflow-y-auto scrollbar-thin">
        {topics.map((topic) => {
          const isChecked = checkedTopics.has(topic.id);
          return (
            <button
              key={topic.id}
              onClick={() => toggleTopic(topic.id)}
              className={cn(
                "w-full flex items-center gap-3 p-2 rounded-lg transition-all text-left hover:bg-secondary",
                isChecked && "bg-success/10"
              )}
            >
              <div className={cn(
                "topic-checkbox",
                isChecked && "checked"
              )}>
                {isChecked && <Check className="h-3 w-3 text-primary-foreground" />}
              </div>
              <span className={cn(
                "text-sm flex-1",
                isChecked && "line-through text-muted-foreground"
              )}>
                {topic.number} {topic.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TopicChecklist;
