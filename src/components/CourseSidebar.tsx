import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Course, Chapter, Topic, Lesson } from '@/types/course';
import { ChevronDown, ChevronRight, Check, Circle, BookOpen, Lightbulb, FileQuestion, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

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
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 400 }}
          className="lesson-indicator bg-success text-success-foreground"
        >
          <Check className="h-3.5 w-3.5" />
        </motion.div>
      );
    }
    if (isActive) {
      return (
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="lesson-indicator bg-primary text-primary-foreground"
        >
          {lesson.type === 'video' ? <Play className="h-3 w-3" /> :
           lesson.type === 'quiz' ? <FileQuestion className="h-3 w-3" /> :
           <BookOpen className="h-3 w-3" />}
        </motion.div>
      );
    }
    return (
      <div className="lesson-indicator bg-muted text-muted-foreground">
        {lesson.type === 'video' ? <Play className="h-3 w-3" /> :
         lesson.type === 'quiz' ? <FileQuestion className="h-3 w-3" /> :
         lesson.type === 'tip' ? <Lightbulb className="h-3 w-3" /> :
         <Circle className="h-3 w-3" />}
      </div>
    );
  };

  const getTopicProgress = (topic: Topic) => {
    const total = topic.lessons.length;
    const completed = topic.lessons.filter(l => completedLessons.has(l.id)).length;
    return `${completed}/${total}`;
  };

  const getChapterProgress = (chapter: Chapter) => {
    const total = chapter.topics.reduce((acc, t) => acc + t.lessons.length, 0);
    const completed = chapter.topics.reduce((acc, t) => 
      acc + t.lessons.filter(l => completedLessons.has(l.id)).length, 0);
    return total > 0 ? (completed / total) * 100 : 0;
  };

  const totalLessons = course.chapters.reduce((acc, ch) => 
    acc + ch.topics.reduce((a, t) => a + t.lessons.length, 0), 0);
  const progressPercent = (completedLessons.size / Math.max(1, totalLessons)) * 100;

  return (
    <TooltipProvider delayDuration={300}>
      <div className="h-full bg-card border-r flex flex-col">
        {/* Header */}
        <div className="p-4 border-b">
          <div className="text-sm font-medium text-primary">{course.code}</div>
          <div className="font-semibold text-foreground mt-0.5 line-clamp-2">{course.title}</div>
          
          {/* Overall progress */}
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-muted-foreground">Overall Progress</span>
              <motion.span
                key={completedLessons.size}
                initial={{ scale: 1.3, color: 'hsl(var(--primary))' }}
                animate={{ scale: 1, color: 'hsl(var(--foreground))' }}
                className="font-medium"
              >
                {completedLessons.size} completed
              </motion.span>
            </div>
            <div className="relative">
              <Progress value={progressPercent} className="h-2" />
              {progressPercent > 0 && progressPercent < 100 && (
                <motion.div
                  className="absolute top-0 h-2 w-1 bg-primary rounded-full"
                  style={{ left: `${progressPercent}%` }}
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </div>
          </div>
        </div>

        {/* Lessons List */}
        <div className="flex-1 overflow-y-auto scrollbar-thin p-2">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide px-3 py-2">
            Chapters
          </div>

          {course.chapters.map((chapter, chapterIdx) => (
            <motion.div
              key={chapter.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: chapterIdx * 0.05 }}
              className="mb-1"
            >
              {/* Chapter Header */}
              <motion.div
                className="chapter-header group"
                onClick={() => toggleChapter(chapter.id)}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <motion.div
                    animate={{ rotate: expandedChapters.has(chapter.id) ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                  </motion.div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                      {chapter.number}. {chapter.title}
                    </div>
                    <Progress value={getChapterProgress(chapter)} className="h-1 mt-1" />
                  </div>
                </div>
                <span className="text-xs text-muted-foreground shrink-0 ml-2">{chapter.duration}</span>
              </motion.div>

              {/* Topics */}
              <AnimatePresence>
                {expandedChapters.has(chapter.id) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="ml-4 mt-1 space-y-1 overflow-hidden"
                  >
                    {chapter.topics.map((topic) => (
                      <div key={topic.id}>
                        {/* Topic Header */}
                        <motion.div
                          className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-secondary/50 rounded-lg text-sm group"
                          onClick={() => toggleTopic(topic.id)}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <motion.div
                              animate={{ rotate: expandedTopics.has(topic.id) ? 90 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                            </motion.div>
                            <span className="text-muted-foreground font-medium shrink-0">{topic.number}</span>
                            <span className="truncate group-hover:text-primary transition-colors">{topic.title}</span>
                          </div>
                          <span className="text-xs text-muted-foreground shrink-0 ml-2">{getTopicProgress(topic)}</span>
                        </motion.div>

                        {/* Lessons */}
                        <AnimatePresence>
                          {expandedTopics.has(topic.id) && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="ml-5 mt-1 space-y-0.5 overflow-hidden"
                            >
                              {topic.lessons.map((lesson, lessonIdx) => {
                                const isActive = activeLesson?.id === lesson.id;
                                const isCompleted = completedLessons.has(lesson.id);
                                
                                return (
                                  <Tooltip key={lesson.id}>
                                    <TooltipTrigger asChild>
                                      <motion.div
                                        initial={{ opacity: 0, x: -8 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: lessonIdx * 0.03 }}
                                        className={cn(
                                          "lesson-item",
                                          isActive && "active"
                                        )}
                                        onClick={() => onLessonSelect(lesson, topic, chapter)}
                                        whileHover={{ x: 4 }}
                                        whileTap={{ scale: 0.97 }}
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
                                      </motion.div>
                                    </TooltipTrigger>
                                    <TooltipContent side="right" className="max-w-[200px]">
                                      <p className="text-xs font-medium">{lesson.title}</p>
                                      <p className="text-xs text-muted-foreground mt-0.5">
                                        {isCompleted ? '✅ Completed' : isActive ? '📖 Currently viewing' : `⏱ ${lesson.duration}`}
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </TooltipProvider>
  );
};

export default CourseSidebar;
