import { useState, useMemo, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { courses } from '@/data/courses';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BookOpen, Menu, X, FileQuestion, Network, Zap, FileText } from 'lucide-react';
import CourseSidebar from '@/components/CourseSidebar';
import LessonContent from '@/components/LessonContent';
import TopicChecklist from '@/components/TopicChecklist';
import ConceptGenome from '@/components/ConceptGenome';
import ExamCramMode from '@/components/ExamCramMode';
import FormulaSheet from '@/components/FormulaSheet';
import Breadcrumbs from '@/components/Breadcrumbs';
import BackToTop from '@/components/BackToTop';
import { ThemeToggle } from '@/components/ThemeToggle';
import BrainBandwidthMonitor from '@/components/BrainBandwidthMonitor';
import WorkingMemoryAssistant from '@/components/WorkingMemoryAssistant';
import { Lesson, Topic, Chapter } from '@/types/course';
import { cn } from '@/lib/utils';
import { celebrateLessonComplete } from '@/lib/celebrations';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useCourseProgress } from '@/hooks/useSessionPersistence';
import SEO from '@/components/SEO';

const Course = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === courseId);
  const { updateProgress, getCourseProgress } = useCourseProgress();
  
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const [showSidebar, setShowSidebar] = useState(true);
  const [showChecklist, setShowChecklist] = useState(false);
  const [rightPanelView, setRightPanelView] = useState<'checklist' | 'genome' | 'cram' | 'formulas'>('checklist');
  const [isLoaded, setIsLoaded] = useState(false);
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

  // Get all topics for checklist
  const allTopics = useMemo(() => {
    if (!course) return [];
    const topics: { id: string; title: string; number: string }[] = [];
    course.chapters.forEach(chapter => {
      chapter.topics.forEach(topic => {
        topics.push({
          id: topic.id,
          title: topic.title,
          number: topic.number
        });
      });
    });
    return topics;
  }, [course]);

  const [currentIndex, setCurrentIndex] = useState(0);

  // Load session on mount
  useEffect(() => {
    if (courseId) {
      const savedProgress = getCourseProgress(courseId);
      if (savedProgress) {
        setCurrentIndex(savedProgress.lastLessonIndex);
        setCompletedLessons(new Set(savedProgress.completedLessons));
      }
      setIsLoaded(true);
    }
  }, [courseId, getCourseProgress]);

  // Save progress when it changes
  useEffect(() => {
    if (courseId && isLoaded) {
      updateProgress(courseId, {
        lastLessonIndex: currentIndex,
        completedLessons: Array.from(completedLessons)
      });
    }
  }, [currentIndex, completedLessons, courseId, isLoaded, updateProgress]);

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
        const wasAlreadyCompleted = completedLessons.has(activeLesson.id);
        setCompletedLessons(prev => new Set([...prev, activeLesson.id]));
        
        // Celebrate first-time completion
        if (!wasAlreadyCompleted) {
          celebrateLessonComplete();
        }
      }
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title={`${course.code} ${course.title} — Notes & Practice`}
        description={`Complete ${course.code} (${course.title}) study guide for ASU students with ${allLessons.length} lessons, flashcards, formulas, and practice questions.`}
        path={`/course/${course.id}`}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: `${course.code} ${course.title}`,
          description: course.description || `${course.code} ${course.title} study notes and practice for ASU students.`,
          provider: {
            "@type": "Organization",
            name: "SunDevilStudy",
            sameAs: "https://sundevilstudy.lovable.app",
          },
        }}
      />
      {/* Top Header */}
      <header className="h-auto border-b bg-card/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon"
              className="lg:hidden"
              onClick={() => setShowSidebar(!showSidebar)}
            >
              {showSidebar ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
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
          
          <div className="text-sm text-muted-foreground hidden md:block">
            {course.title}
          </div>

          <div className="flex items-center gap-2">
            <Link to={`/practice-tests/${course.id}`}>
              <Button variant="outline" size="sm" className="gap-2 hidden sm:flex">
                <FileQuestion className="h-4 w-4" />
                Practice Tests
              </Button>
            </Link>
            
            {/* Quick access buttons for new features */}
            <div className="hidden lg:flex items-center gap-1 border-l pl-2 ml-2">
              <Button 
                variant={rightPanelView === 'genome' && showChecklist ? 'default' : 'ghost'} 
                size="sm"
                onClick={() => { setShowChecklist(true); setRightPanelView('genome'); }}
                title="Concept Genome"
              >
                <Network className="h-4 w-4" />
              </Button>
              <Button 
                variant={rightPanelView === 'cram' && showChecklist ? 'default' : 'ghost'} 
                size="sm"
                onClick={() => { setShowChecklist(true); setRightPanelView('cram'); }}
                title="Exam Cram Mode"
              >
                <Zap className="h-4 w-4" />
              </Button>
              <Button 
                variant={rightPanelView === 'formulas' && showChecklist ? 'default' : 'ghost'} 
                size="sm"
                onClick={() => { setShowChecklist(true); setRightPanelView('formulas'); }}
                title="Formula Sheet"
              >
                <FileText className="h-4 w-4" />
              </Button>
            </div>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => { setShowChecklist(!showChecklist); setRightPanelView('checklist'); }}
              className="hidden lg:flex"
            >
              {showChecklist ? 'Hide Panel' : 'Topic Checklist'}
            </Button>
            <div className="relative">
              <BrainBandwidthMonitor />
            </div>
            <ThemeToggle />
          </div>
        </div>
        {/* Breadcrumbs */}
        <div className="px-4 py-1.5 border-t bg-secondary/30">
          <Breadcrumbs items={[
            { label: course.subject.charAt(0).toUpperCase() + course.subject.slice(1), href: `/subject/${course.subject}` },
            { label: course.code, href: `/course/${course.id}` },
            ...(activeLesson ? [{ label: activeLesson.title }] : []),
          ]} />
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex min-h-0 relative">
        {/* Sidebar */}
        <div className={cn(
          "transition-all duration-300",
          showSidebar ? "w-72 lg:w-80" : "w-0",
          "lg:relative absolute inset-y-0 left-0 z-40"
        )}>
          {showSidebar && (
            <CourseSidebar
              course={course}
              activeLesson={activeLesson}
              onLessonSelect={handleLessonSelect}
              completedLessons={completedLessons}
            />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 flex min-h-0">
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
              allTopics={allLessons.map(l => ({ topic: l.topic, chapter: l.chapter }))}
              onNavigateToTopic={(topicId) => {
                const idx = allLessons.findIndex(l => l.topic.id === topicId);
                if (idx !== -1) setCurrentIndex(idx);
              }}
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

        {/* Right Panel - Enhanced with tabs */}
        {showChecklist && (
          <div className="w-80 border-l hidden lg:block bg-card overflow-y-auto">
            <Tabs value={rightPanelView} onValueChange={(v) => setRightPanelView(v as typeof rightPanelView)} className="h-full flex flex-col">
              <TabsList className="w-full justify-start rounded-none border-b bg-transparent p-0">
                <TabsTrigger 
                  value="checklist" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary px-4"
                >
                  Checklist
                </TabsTrigger>
                <TabsTrigger 
                  value="genome" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary px-4"
                >
                  Map
                </TabsTrigger>
                <TabsTrigger 
                  value="cram" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary px-4"
                >
                  Cram
                </TabsTrigger>
                <TabsTrigger 
                  value="formulas" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary px-4"
                >
                  Formulas
                </TabsTrigger>
              </TabsList>
              
              <div className="flex-1 overflow-y-auto p-4">
                <TabsContent value="checklist" className="mt-0 h-full">
                  <TopicChecklist topics={allTopics} courseId={course.id} />
                </TabsContent>
                
                <TabsContent value="genome" className="mt-0 h-full">
                  <ConceptGenome 
                    course={course} 
                    completedTopics={new Set()} 
                    onTopicSelect={(topicId) => {
                      // Find the topic and navigate to its first lesson
                      const topicData = allLessons.find(l => l.topic.id === topicId);
                      if (topicData) {
                        const index = allLessons.findIndex(l => l.topic.id === topicId);
                        setCurrentIndex(index);
                      }
                    }}
                  />
                </TabsContent>
                
                <TabsContent value="cram" className="mt-0 h-full">
                  <ExamCramMode course={course} />
                </TabsContent>
                
                <TabsContent value="formulas" className="mt-0 h-full">
                  <FormulaSheet course={course} />
                </TabsContent>
              </div>
            </Tabs>
          </div>
        )}
      </div>
      <WorkingMemoryAssistant />
      <BackToTop />
    </div>
  );
};

export default Course;
