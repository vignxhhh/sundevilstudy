import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { courses } from '@/data/courses';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BookOpen } from 'lucide-react';
import CourseSidebar from '@/components/CourseSidebar';
import LessonContent from '@/components/LessonContent';
import { Lesson, Topic, Chapter } from '@/types/course';

const Course = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courses.find(c => c.id === courseId);
  
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  
  // Flatten all lessons for navigation
  const allLessons = useMemo(() => {
    if (!course) return [];
    const lessons: { lesson: Lesson; topic: Topic; chapter: Chapter }[] = [];
    course.chapters.forEach(chapter => {
      chapter.topics.forEach(topic => {
        topic.lessons.forEach(lesson => {
          lessons.push({ lesson, topic, chapter });
        });
      });
    });
    return lessons;
  }, [course]);

  const [currentIndex, setCurrentIndex] = useState(0);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Course not found</h2>
          <Link to="/">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const currentLessonData = allLessons[currentIndex];
  const activeLesson = currentLessonData?.lesson || null;
  const activeTopic = currentLessonData?.topic;
  const activeChapter = currentLessonData?.chapter;

  const handleLessonSelect = (lesson: Lesson, topic: Topic, chapter: Chapter) => {
    const index = allLessons.findIndex(l => l.lesson.id === lesson.id);
    if (index !== -1) {
      setCurrentIndex(index);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < allLessons.length - 1) {
      // Mark current as completed when moving to next
      if (activeLesson) {
        setCompletedLessons(prev => new Set([...prev, activeLesson.id]));
      }
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Header */}
      <header className="h-14 border-b bg-card flex items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <Link to={`/subject/${course.subject}`}>
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back</span>
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <span className="font-semibold">{course.code}</span>
          </div>
        </div>
        
        <div className="text-sm text-muted-foreground">
          ASU Engineering Notes
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            Course Overview
          </Button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex min-h-0">
        {/* Sidebar */}
        <CourseSidebar
          course={course}
          activeLesson={activeLesson}
          onLessonSelect={handleLessonSelect}
          completedLessons={completedLessons}
        />

        {/* Content */}
        {activeLesson && activeTopic && activeChapter ? (
          <LessonContent
            lesson={activeLesson}
            topic={activeTopic}
            chapter={activeChapter}
            courseTitle={course.title}
            onPrevious={handlePrevious}
            onNext={handleNext}
            hasPrevious={currentIndex > 0}
            hasNext={currentIndex < allLessons.length - 1}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-xl font-semibold mb-2">Select a lesson to begin</h2>
              <p className="text-muted-foreground">Choose a lesson from the sidebar to start learning</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Course;
