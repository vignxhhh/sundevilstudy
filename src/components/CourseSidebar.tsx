import { useState } from 'react';
import { Course, Chapter, Topic, Lesson } from '@/types/course';
import { ChevronDown, ChevronRight, Check, Circle, BookOpen, Lightbulb, FileQuestion } from 'lucide-react';
import { cn } from '@/lib/utils';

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
          <Circle className="h-2.5 w-2.5 fill-current" />
        </div>
      );
    }

    const iconClass = "h-3.5 w-3.5";
    switch (lesson.type) {
      case 'lesson':
        return <div className="lesson-indicator border-2 border-muted-foreground/40"><BookOpen className={iconClass + " text-muted-foreground"} /></div>;
      case 'example':
        return <div className="lesson-indicator border-2 border-muted-foreground/40"><Lightbulb className={iconClass + " text-muted-foreground"} /></div>;
      case 'practice':
        return <div className="lesson-indicator border-2 border-muted-foreground/40"><FileQuestion className={iconClass + " text-muted-foreground"} /></div>;
    }
  };

  const getTopicProgress = (topic: Topic) => {
    const completed = topic.lessons.filter(l => completedLessons.has(l.id)).length;
    return `${completed}/${topic.lessons.length}`;
  };

  return (
    <div className="w-72 lg:w-80 bg-card border-r flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="text-sm font-medium text-muted-foreground">{course.code}</div>
        <div className="font-semibold text-foreground mt-0.5">{course.title}</div>
      </div>

      {/* Lessons List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-2">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide px-3 py-2">
          Lessons & Practice
        </div>

        {course.chapters.map((chapter) => (
          <div key={chapter.id} className="mb-1">
            {/* Chapter Header */}
            <div
              className="chapter-header"
              onClick={() => toggleChapter(chapter.id)}
            >
              <div className="flex items-center gap-2">
                {expandedChapters.has(chapter.id) ? (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                )}
                <div>
                  <div className="text-sm font-medium">
                    {chapter.number}. {chapter.title}
                  </div>
                </div>
              </div>
              <span className="text-xs text-muted-foreground">{chapter.duration}</span>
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
                      <div className="flex items-center gap-2">
                        {expandedTopics.has(topic.id) ? (
                          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                        )}
                        <span className="text-muted-foreground font-medium">{topic.number}.</span>
                        <span>{topic.title}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{getTopicProgress(topic)}</span>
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
                                <div className="truncate">{lesson.title}</div>
                              </div>
                              <span className={cn(
                                "text-xs shrink-0",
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
