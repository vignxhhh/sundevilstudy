import { Link, useNavigate } from 'react-router-dom';
import { subjects, courses } from '@/data/courses';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, BookOpen, Lightbulb, Volume2, ChevronRight, PlayCircle, Users, Award, Zap, Sparkles } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

const Index = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    // Navigate to first subject
    navigate(`/subject/${subjects[0]?.id || 'math'}`);
  };

  const handleStartLearning = () => {
    // Navigate to first available course
    const firstCourse = courses[0];
    if (firstCourse) {
      navigate(`/course/${firstCourse.id}`);
    }
  };

  const scrollToSubjects = () => {
    document.getElementById('subjects-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background transition-theme">
      {/* Navigation */}
      <nav className="bg-card/80 backdrop-blur-xl border-b sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">StudyHub</span>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              {subjects.map(subject => (
                <Link 
                  key={subject.id}
                  to={`/subject/${subject.id}`}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {subject.name}
                </Link>
              ))}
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

      {/* Hero Section - Modern gradient style */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        {/* Background gradient orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/30 rounded-full blur-[120px] -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent/30 rounded-full blur-[120px] translate-y-1/2" />
        </div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              <span>Powered by AI-enhanced learning</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight">
              Learn Smarter,
              <br />
              <span className="gradient-text">Not Harder</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Comprehensive notes, interactive flashcards, and AI-powered voice lectures for ASU engineering courses
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={handleStartLearning}
                className="rounded-full gradient-bg hover:opacity-90 transition-opacity text-lg px-8 py-6 gap-2"
              >
                <PlayCircle className="h-5 w-5" />
                Start Learning
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={scrollToSubjects}
                className="rounded-full text-lg px-8 py-6"
              >
                View All Courses
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{courses.length}+</div>
                <div className="text-sm text-muted-foreground">Courses</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">100+</div>
                <div className="text-sm text-muted-foreground">Lessons</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Access</div>
              </div>
            </div>
          </div>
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

          <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-5 max-w-6xl mx-auto">
            {subjects.map((subject) => {
              const subjectCourses = courses.filter(c => c.subject === subject.id);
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
                        {subjectCourses.length} courses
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
              Our platform provides comprehensive study tools designed for engineering students
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            <Card className="text-center p-6 border-0 shadow-lg hover-card-lift bg-card">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Detailed Notes</h3>
              <p className="text-muted-foreground text-sm">
                Comprehensive course notes with downloadable content
              </p>
            </Card>
            
            <Card className="text-center p-6 border-0 shadow-lg hover-card-lift bg-card">
              <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="h-7 w-7 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Interactive Flashcards</h3>
              <p className="text-muted-foreground text-sm">
                Note Ninja-style flashcards with mastery tracking
              </p>
            </Card>
            
            <Card className="text-center p-6 border-0 shadow-lg hover-card-lift bg-card">
              <div className="w-14 h-14 rounded-2xl bg-success/10 flex items-center justify-center mx-auto mb-4">
                <Volume2 className="h-7 w-7 text-success" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Voice Lectures</h3>
              <p className="text-muted-foreground text-sm">
                AI-generated revision lectures for better retention
              </p>
            </Card>

            <Card className="text-center p-6 border-0 shadow-lg hover-card-lift bg-card">
              <div className="w-14 h-14 rounded-2xl bg-warning/10 flex items-center justify-center mx-auto mb-4">
                <Zap className="h-7 w-7 text-warning" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Study Modes</h3>
              <p className="text-muted-foreground text-sm">
                Cram, Deep Dive, Exam Review & Audio Notes
              </p>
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
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Ace Your Exams?</h2>
              <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
                Join thousands of ASU students using StudyHub to improve their grades
              </p>
              <Button 
                size="lg" 
                onClick={handleStartLearning}
                className="rounded-full bg-white text-primary hover:bg-white/90 text-lg px-8"
              >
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
          <div className="flex items-center justify-center gap-2 mb-2">
            <GraduationCap className="h-5 w-5 text-primary" />
            <span className="font-semibold">StudyHub</span>
          </div>
          <p className="text-sm">© 2024 ASU Study Hub. Made for ASU Engineering Students.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
