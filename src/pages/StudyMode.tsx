import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { courses, subjects } from '@/data/courses';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Zap, BookMarked, FileText, Headphones, ChevronRight, Check, Play } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import FlashcardViewer from '@/components/FlashcardViewer';
import VideoPlayer from '@/components/VideoPlayer';
import { cn } from '@/lib/utils';

const StudyMode = () => {
  const { subjectId, mode } = useParams<{ subjectId: string; mode: string }>();
  const navigate = useNavigate();
  const subject = subjects.find(s => s.id === subjectId);
  const subjectCourses = courses.filter(c => c.subject === subjectId);
  
  const [currentCourseIndex, setCurrentCourseIndex] = useState(0);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);

  // Flatten all lessons for this subject
  const allLessons = useMemo(() => {
    const lessons: { lesson: any; course: any; chapter: any; topic: any }[] = [];
    subjectCourses.forEach(course => {
      course.chapters.forEach(chapter => {
        chapter.topics.forEach(topic => {
          topic.lessons.forEach(lesson => {
            lessons.push({ lesson, course, chapter, topic });
          });
        });
      });
    });
    return lessons;
  }, [subjectCourses]);

  // Generate flashcards for cram mode
  const cramFlashcards = useMemo(() => {
    return allLessons.slice(0, 20).map((item, i) => ({
      id: `cram-${i}`,
      front: item.lesson.keyPoints?.[0] || `Key concept from ${item.lesson.title}`,
      back: item.lesson.content.split('.').slice(0, 2).join('.') + '.',
      hint: `From ${item.topic.title}`
    }));
  }, [allLessons]);

  if (!subject) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Subject not found</h2>
          <Link to="/">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const getModeConfig = () => {
    switch (mode) {
      case 'cram':
        return {
          title: 'Cram Mode',
          subtitle: 'Quick review of all key concepts',
          icon: Zap,
          color: 'from-orange-400 to-rose-500'
        };
      case 'deep-dive':
        return {
          title: 'Deep Dive',
          subtitle: 'In-depth chapter exploration',
          icon: BookMarked,
          color: 'from-blue-400 to-indigo-500'
        };
      case 'exam-review':
        return {
          title: 'Exam Review',
          subtitle: 'Focused exam preparation',
          icon: FileText,
          color: 'from-emerald-400 to-teal-500'
        };
      case 'audio-notes':
        return {
          title: 'Audio Notes',
          subtitle: 'Listen & Learn on the go',
          icon: Headphones,
          color: 'from-purple-400 to-violet-500'
        };
      default:
        return {
          title: 'Study Mode',
          subtitle: 'Learn at your own pace',
          icon: BookMarked,
          color: 'from-primary to-accent'
        };
    }
  };

  const modeConfig = getModeConfig();
  const currentLesson = allLessons[currentLessonIndex];

  const handleNext = () => {
    if (currentLessonIndex < allLessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-xl border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to={`/subject/${subjectId}`}>
                <Button variant="ghost" size="sm" className="gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
              </Link>
              <div className="h-6 w-px bg-border" />
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${modeConfig.color} flex items-center justify-center`}>
                  <modeConfig.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="font-bold">{modeConfig.title}</h1>
                  <p className="text-sm text-muted-foreground">{subject.name}</p>
                </div>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {mode === 'cram' && (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Quick Review Flashcards</h2>
              <p className="text-muted-foreground">Review all key concepts at a glance</p>
            </div>
            <FlashcardViewer flashcards={cramFlashcards} lessonTitle={`${subject.name} Quick Review`} />
          </div>
        )}

        {mode === 'deep-dive' && currentLesson && (
          <div className="max-w-4xl mx-auto">
            {/* Progress bar */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">{currentLessonIndex + 1} / {allLessons.length}</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
                  style={{ width: `${((currentLessonIndex + 1) / allLessons.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Current lesson */}
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="text-sm text-muted-foreground mb-2">
                  {currentLesson.course.code} • {currentLesson.topic.title}
                </div>
                <h2 className="text-2xl font-bold mb-4">{currentLesson.lesson.title}</h2>
                
                <div className="prose dark:prose-invert max-w-none">
                  {currentLesson.lesson.content.split('\n\n').map((p: string, i: number) => (
                    <p key={i} className="text-foreground leading-relaxed mb-4">{p}</p>
                  ))}
                </div>

                {currentLesson.lesson.keyPoints && (
                  <div className="mt-6 p-4 bg-primary/5 rounded-xl">
                    <h3 className="font-semibold mb-3">Key Points</h3>
                    <ul className="space-y-2">
                      {currentLesson.lesson.keyPoints.map((point: string, i: number) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button 
                variant="outline" 
                onClick={handlePrevious}
                disabled={currentLessonIndex === 0}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
              <Button 
                onClick={handleNext}
                disabled={currentLessonIndex === allLessons.length - 1}
              >
                Next Lesson
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {mode === 'exam-review' && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Exam Review</h2>
              <p className="text-muted-foreground">Focus on the most important topics for your exam</p>
            </div>

            <div className="grid gap-4">
              {subjectCourses.map(course => (
                <Card key={course.id} className="hover-card-lift">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium text-primary">{course.code}</div>
                        <h3 className="text-lg font-bold">{course.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {course.chapters.length} chapters • {course.chapters.reduce((acc, ch) => 
                            acc + ch.topics.reduce((a, t) => a + t.lessons.length, 0), 0)} lessons
                        </p>
                      </div>
                      <Button onClick={() => navigate(`/course/${course.id}`)}>
                        Start Review
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {mode === 'audio-notes' && (
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Audio Revision Lectures</h2>
              <p className="text-muted-foreground">Listen and learn on the go</p>
            </div>

            <div className="space-y-6">
              {allLessons.slice(0, 10).map((item, i) => (
                <Card key={i} className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="p-4 border-b">
                      <div className="text-sm text-muted-foreground">{item.course.code}</div>
                      <h3 className="font-semibold">{item.lesson.title}</h3>
                    </div>
                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-4">
                      <div className="flex items-center gap-4">
                        <Button size="icon" className="rounded-full h-12 w-12 shrink-0">
                          <Play className="h-5 w-5 ml-0.5" />
                        </Button>
                        <div className="flex-1">
                          <div className="h-2 bg-white/20 rounded-full">
                            <div className="h-full w-0 bg-primary rounded-full" />
                          </div>
                          <div className="flex justify-between text-xs text-white/60 mt-1">
                            <span>0:00</span>
                            <span>{item.lesson.duration}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default StudyMode;
