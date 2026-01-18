import { Link, useNavigate } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { subjects, courses } from '@/data/courses';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Lightbulb, Volume2, ChevronRight, PlayCircle, Users, Award, Zap, GraduationCap, Target, Brain, FileText } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import CourseSearch from '@/components/CourseSearch';
import DevilLogo from '@/components/DevilLogo';
import StudyStreakBanner from '@/components/StudyStreakBanner';
import AnimatedCounter from '@/components/AnimatedCounter';
import SubjectPickerDialog from '@/components/SubjectPickerDialog';

const Index = () => {
  const navigate = useNavigate();
  const [subjectPickerOpen, setSubjectPickerOpen] = useState(false);

  const handleGetStarted = () => {
    navigate(`/subject/${subjects[0]?.id || 'math'}`);
  };

  const handleStartLearning = () => {
    setSubjectPickerOpen(true);
  };

  const scrollToSubjects = () => {
    document.getElementById('subjects-section')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  // Calculate total lessons
  const totalLessons = courses.reduce((acc, course) => 
    acc + course.chapters.reduce((a, ch) => 
      a + ch.topics.reduce((t, topic) => t + topic.lessons.length, 0), 0), 0);

  return (
    <div className="min-h-screen bg-background transition-theme">
      <SubjectPickerDialog open={subjectPickerOpen} onOpenChange={setSubjectPickerOpen} />
      {/* Navigation */}
      <nav className="bg-card/80 backdrop-blur-xl border-b sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <DevilLogo size="md" />
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight">SunDevilStudy</span>
                <span className="text-[10px] text-muted-foreground -mt-1">For ASU Students</span>
              </div>
            </div>

            {/* Draggable / scrollable subject nav */}
            <div className="hidden md:block flex-1 px-6">
              <div
                className="relative scroll-fade-x"
                onPointerDown={(e) => {
                  const el = e.currentTarget.firstElementChild as HTMLDivElement | null;
                  if (!el) return;
                  el.setPointerCapture(e.pointerId);
                  (el as any).dataset.dragging = '1';
                  (el as any).dataset.startX = String(e.clientX);
                  (el as any).dataset.startScroll = String(el.scrollLeft);
                }}
                onPointerMove={(e) => {
                  const el = e.currentTarget.firstElementChild as HTMLDivElement | null;
                  if (!el) return;
                  if ((el as any).dataset.dragging !== '1') return;
                  const startX = Number((el as any).dataset.startX || 0);
                  const startScroll = Number((el as any).dataset.startScroll || 0);
                  el.scrollLeft = startScroll - (e.clientX - startX);
                }}
                onPointerUp={(e) => {
                  const el = e.currentTarget.firstElementChild as HTMLDivElement | null;
                  if (!el) return;
                  (el as any).dataset.dragging = '0';
                  el.releasePointerCapture(e.pointerId);
                }}
              >
                <div className="flex items-center gap-6 overflow-x-auto hide-scrollbar cursor-grab active:cursor-grabbing select-none py-2">
                  {subjects.map(subject => (
                    <Link
                      key={subject.id}
                      to={`/subject/${subject.id}`}
                      className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors whitespace-nowrap"
                      draggable={false}
                    >
                      {subject.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button onClick={handleGetStarted} className="rounded-full gradient-bg hover:opacity-90 transition-opacity">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - ASU themed */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        {/* Background gradient orbs - ASU Maroon & Gold */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent/25 rounded-full blur-[120px] translate-y-1/2" />
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <GraduationCap className="h-4 w-4" />
              <span>Arizona State University • Forks Up! 🔱</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.05] tracking-tight text-balance">
              Study Smarter,
              <br />
              <span className="gradient-text">Ace Your Classes</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Comprehensive notes, flashcards, practice tests & AI-powered revision for ASU engineering students
            </p>
            
            {/* Search Bar */}
            <div className="mb-8">
              <CourseSearch className="mx-auto" />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={handleStartLearning} className="rounded-full gradient-bg hover:opacity-90 transition-opacity text-lg px-8 py-6 gap-2">
                <PlayCircle className="h-5 w-5" />
                Start Learning
              </Button>
              <Button size="lg" variant="outline" onClick={scrollToSubjects} className="rounded-full text-lg px-8 py-6">
                Explore Courses
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-6 mt-16 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  <AnimatedCounter end={courses.length} duration={1500} />
                </div>
                <div className="text-sm text-muted-foreground">Courses</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  <AnimatedCounter end={totalLessons} duration={2000} suffix="+" />
                </div>
                <div className="text-sm text-muted-foreground">Lessons</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  <AnimatedCounter end={500} duration={1800} suffix="+" />
                </div>
                <div className="text-sm text-muted-foreground">Flashcards</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Access</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Study Streak Banner */}
      <section className="py-4">
        <div className="container mx-auto px-4">
          <StudyStreakBanner className="max-w-4xl mx-auto" />
        </div>
      </section>

      {/* Subjects Section */}
      <section id="subjects-section" className="py-20 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Subject</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Select a subject to explore available courses and study materials
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 max-w-7xl mx-auto">
            {subjects.map(subject => {
              const subjectCourses = courses.filter(c => c.subject === subject.id);
              const totalSubjectLessons = subjectCourses.reduce((acc, course) => 
                acc + course.chapters.reduce((a, ch) => 
                  a + ch.topics.reduce((t, topic) => t + topic.lessons.length, 0), 0), 0);
              
              return (
                <Link key={subject.id} to={`/subject/${subject.id}`}>
                  <Card className="h-full hover-card-lift cursor-pointer group border-2 border-transparent hover:border-primary/30 bg-card">
                    <CardHeader className="text-center pb-2">
                      <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">{subject.icon}</div>
                      <CardTitle className="text-lg group-hover:text-primary transition-colors">
                        {subject.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center pt-0">
                      <div className="text-sm text-muted-foreground">
                        {subjectCourses.length} courses • {totalSubjectLessons} lessons
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need to Succeed</h2>
            <p className="text-muted-foreground text-lg">
              Complete study toolkit designed for ASU Sun Devils
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            <Card className="text-center p-6 border-0 shadow-lg hover-card-lift bg-card">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Detailed Notes</h3>
              <p className="text-muted-foreground text-sm">
                Comprehensive ASU course notes with visual diagrams
              </p>
            </Card>
            
            <Card className="text-center p-6 border-0 shadow-lg hover-card-lift bg-card">
              <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center mx-auto mb-4">
                <Brain className="h-7 w-7 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Flashcards</h3>
              <p className="text-muted-foreground text-sm">
                Interactive flashcards with mastery tracking
              </p>
            </Card>
            
            <Card className="text-center p-6 border-0 shadow-lg hover-card-lift bg-card">
              <div className="w-14 h-14 rounded-2xl bg-success/10 flex items-center justify-center mx-auto mb-4">
                <Volume2 className="h-7 w-7 text-success" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Audio Revision</h3>
              <p className="text-muted-foreground text-sm">
                AI-powered voice lectures for study on the go
              </p>
            </Card>

            <Card className="text-center p-6 border-0 shadow-lg hover-card-lift bg-card">
              <div className="w-14 h-14 rounded-2xl bg-warning/10 flex items-center justify-center mx-auto mb-4">
                <Target className="h-7 w-7 text-warning" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Practice Tests</h3>
              <p className="text-muted-foreground text-sm">
                Exam-style questions with instant feedback
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Study Modes Section */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Multiple Study Modes</h2>
            <p className="text-muted-foreground text-lg">
              Choose how you want to learn based on your goals
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
            <Card className="p-6 hover-card-lift cursor-pointer border-2 hover:border-primary/30">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-bold mb-2">Cram Mode</h3>
              <p className="text-sm text-muted-foreground">Quick flashcard review before exams</p>
            </Card>

            <Card className="p-6 hover-card-lift cursor-pointer border-2 hover:border-primary/30">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-bold mb-2">Deep Dive</h3>
              <p className="text-sm text-muted-foreground">In-depth chapter exploration</p>
            </Card>

            <Card className="p-6 hover-card-lift cursor-pointer border-2 hover:border-primary/30">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center mb-4">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-bold mb-2">Exam Review</h3>
              <p className="text-sm text-muted-foreground">Practice tests and mock exams</p>
            </Card>

            <Card className="p-6 hover-card-lift cursor-pointer border-2 hover:border-primary/30">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-violet-500 flex items-center justify-center mb-4">
                <Volume2 className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-bold mb-2">Audio Notes</h3>
              <p className="text-sm text-muted-foreground">Listen while walking to class</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-primary to-accent rounded-3xl p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10" />
            <div className="relative">
              <div className="text-6xl mb-4">🔱</div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Ace Your Exams?</h2>
              <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
                Join Sun Devils using SunDevilStudy to boost their GPA
              </p>
              <Button size="lg" onClick={handleStartLearning} className="rounded-full bg-white text-primary hover:bg-white/90 text-lg px-8 shadow-lg">
                Start Learning Free
                <ChevronRight className="h-5 w-5 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <div className="flex items-center justify-center gap-3 mb-2">
            <DevilLogo size="sm" />
            <span className="font-semibold">SunDevilStudy</span>
          </div>
          <p className="text-sm">© 2025 SunDevilStudy. Made for ASU Engineering Students. Go Devils! 🔱</p>
          <p className="text-xs mt-2 text-muted-foreground/60">Not officially affiliated with Arizona State University</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
