import { useState } from 'react';
import { Course, Chapter, Topic, Lesson } from '@/types/course';
import { ChevronDown, ChevronRight, Check, Circle, BookOpen, Lightbulb, FileQuestion, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

interface CourseSidebarProps {
  course: Course;
  activeLesson: Lesson | null;
  onLessonSelect: (lesson: Lesson, topic: Topic, chapter: Chapter) => void;
  completedLessons: Set<string>;
}

const CourseSidebar = ({ course, activeLesson, onLessonSelect, completedLessons }: CourseSidebarProps) => {
  const [expandedChapters, setExpandedChapters] = useState<Set<string>>(new Set([course.chapters[0]?.id]));
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set());

  const toggleChapter = (chapterId: string) => {
    const newExpanded = new Set(expandedChapters);
    if (newExpanded.has(chapterId)) {
      newExpanded.delete(chapterId);
    } else {
      newExpanded.add(chapterId);
    }
    setExpandedChapters(newExpanded);
  };

  const toggleTopic = (topicId: string) => {
    const newExpanded = new Set(expandedTopics);
    if (newExpanded.has(topicId)) {
      newExpanded.delete(topicId);
    } else {
      newExpanded.add(topicId);
    }
    setExpandedTopics(newExpanded);
  };

  const getLessonIcon = (lesson: Lesson, isActive: boolean, isCompleted: boolean) => {
    if (isCompleted) {
      return (
        <div className="lesson-indicator bg-success text-success-foreground">
          <Check className="h-3 w-3" />
        </div>
      );
    }
    
    if (isActive) {
      return (
        <div className="lesson-indicator bg-primary text-primary-foreground">
          <Play className="h-2.5 w-2.5" />
        </div>
      );
    }

    const iconClass = "h-3.5 w-3.5";
    switch (lesson.type) {
      case 'lesson':
        return <div className="lesson-indicator border-2 border-muted-foreground/30 bg-muted/50"><BookOpen className={iconClass + " text-muted-foreground"} /></div>;
      case 'example':
        return <div className="lesson-indicator border-2 border-muted-foreground/30 bg-muted/50"><Lightbulb className={iconClass + " text-muted-foreground"} /></div>;
      case 'practice':
        return <div className="lesson-indicator border-2 border-muted-foreground/30 bg-muted/50"><FileQuestion className={iconClass + " text-muted-foreground"} /></div>;
    }
  };

  const getTopicProgress = (topic: Topic) => {
    const completed = topic.lessons.filter(l => completedLessons.has(l.id)).length;
    return `${completed}/${topic.lessons.length}`;
  };

  const getChapterProgress = (chapter: Chapter) => {
    let total = 0;
    let completed = 0;
    chapter.topics.forEach(topic => {
      topic.lessons.forEach(lesson => {
        total++;
        if (completedLessons.has(lesson.id)) completed++;
      });
    });
    return total > 0 ? (completed / total) * 100 : 0;
  };

  return (
    <div className="w-full h-full bg-card border-r flex flex-col">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="text-sm font-medium text-primary">{course.code}</div>
        <div className="font-semibold text-foreground mt-0.5 line-clamp-2">{course.title}</div>
        
        {/* Overall progress */}
        <div className="mt-3">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-muted-foreground">Overall Progress</span>
            <span className="font-medium">{completedLessons.size} completed</span>
          </div>
          <Progress 
            value={(completedLessons.size / Math.max(1, course.chapters.reduce((acc, ch) => 
              acc + ch.topics.reduce((a, t) => a + t.lessons.length, 0), 0))) * 100} 
            className="h-1.5"
          />
        </div>
      </div>

      {/* Lessons List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-2">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide px-3 py-2">
          Chapters
        </div>

        {course.chapters.map((chapter) => (
          <div key={chapter.id} className="mb-1">
            {/* Chapter Header */}
            <div
              className="chapter-header"
              onClick={() => toggleChapter(chapter.id)}
            >
              <div className="flex items-center gap-2 flex-1 min-w-0">
                {expandedChapters.has(chapter.id) ? (
                  <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium truncate">
                    {chapter.number}. {chapter.title}
                  </div>
                  <Progress value={getChapterProgress(chapter)} className="h-1 mt-1" />
                </div>
              </div>
              <span className="text-xs text-muted-foreground shrink-0 ml-2">{chapter.duration}</span>
            </div>

            {/* Topics */}
            {expandedChapters.has(chapter.id) && (
              <div className="ml-4 mt-1 space-y-1">
                {chapter.topics.map((topic) => (
                  <div key={topic.id}>
                    {/* Topic Header */}
                    <div
                      className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-secondary/50 rounded-lg text-sm"
                      onClick={() => toggleTopic(topic.id)}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {expandedTopics.has(topic.id) ? (
                          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                        )}
                        <span className="text-muted-foreground font-medium shrink-0">{topic.number}</span>
                        <span className="truncate">{topic.title}</span>
                      </div>
                      <span className="text-xs text-muted-foreground shrink-0 ml-2">{getTopicProgress(topic)}</span>
                    </div>

                    {/* Lessons */}
                    {expandedTopics.has(topic.id) && (
                      <div className="ml-5 mt-1 space-y-0.5">
                        {topic.lessons.map((lesson) => {
                          const isActive = activeLesson?.id === lesson.id;
                          const isCompleted = completedLessons.has(lesson.id);
                          
                          return (
                            <div
                              key={lesson.id}
                              className={cn(
                                "lesson-item",
                                isActive && "active"
                              )}
                              onClick={() => onLessonSelect(lesson, topic, chapter)}
                            >
                              {getLessonIcon(lesson, isActive, isCompleted)}
                              <div className="flex-1 min-w-0">
                                <div className="truncate text-sm">{lesson.title}</div>
                              </div>
                              <span className={cn(
                                "text-xs shrink-0 ml-2",
                                isActive ? "text-primary-foreground/80" : "text-muted-foreground"
                              )}>
                                {lesson.duration}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseSidebar;
