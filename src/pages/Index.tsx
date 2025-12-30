import { Link } from 'react-router-dom';
import { subjects, courses } from '@/data/courses';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, BookOpen, Lightbulb, Volume2, ChevronRight, PlayCircle } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-card border-b sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg">ASU Study Hub</span>
            </div>
            
            <div className="hidden md:flex items-center gap-6">
              {subjects.map(subject => (
                <Link 
                  key={subject.id}
                  to={`/subject/${subject.id}`}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {subject.name}
                </Link>
              ))}
            </div>

            <Button size="sm">Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-accent py-20 lg:py-28">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.3)_1px,transparent_0)] bg-[size:40px_40px]" />
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center text-primary-foreground">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Master Your Engineering Courses
            </h1>
            <p className="text-xl md:text-2xl opacity-90 mb-8">
              Comprehensive notes, worked examples, and voice lectures for ASU Math, Physics, and Chemistry courses
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={`/course/${courses[0]?.id || 'mat-265'}`}>
                <Button size="lg" variant="secondary" className="w-full sm:w-auto gap-2 text-base">
                  <PlayCircle className="h-5 w-5" />
                  Start Learning
                </Button>
              </Link>
              <Button size="lg" variant="hero" className="w-full sm:w-auto text-base" onClick={() => {
                document.getElementById('subjects-section')?.scrollIntoView({ behavior: 'smooth' });
              }}>
                View All Courses
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section id="subjects-section" className="py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Choose Your Subject</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Select a subject to explore available courses and study materials
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {subjects.map((subject) => {
              const subjectCourses = courses.filter(c => c.subject === subject.id);
              return (
                <Link key={subject.id} to={`/subject/${subject.id}`}>
                  <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group border-2 hover:border-primary/50">
                    <CardHeader className="text-center pb-4">
                      <div className="text-6xl mb-4">{subject.icon}</div>
                      <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                        {subject.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <CardDescription className="text-base mb-4">
                        {subject.description}
                      </CardDescription>
                      <div className="text-sm text-muted-foreground mb-4">
                        {subjectCourses.length} courses available
                      </div>
                      <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        Explore Courses
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Everything You Need to Succeed</h2>
            <p className="text-muted-foreground text-lg">
              Our platform provides comprehensive study tools designed for engineering students
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            <Card className="text-center p-6 border-0 shadow-lg">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Detailed Notes</h3>
              <p className="text-muted-foreground">
                Comprehensive course notes covering all major topics with clear explanations
              </p>
            </Card>
            
            <Card className="text-center p-6 border-0 shadow-lg">
              <div className="w-14 h-14 rounded-2xl bg-warning/10 flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="h-7 w-7 text-warning" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Worked Examples</h3>
              <p className="text-muted-foreground">
                Step-by-step solutions to help you understand complex problems
              </p>
            </Card>
            
            <Card className="text-center p-6 border-0 shadow-lg">
              <div className="w-14 h-14 rounded-2xl bg-success/10 flex items-center justify-center mx-auto mb-4">
                <Volume2 className="h-7 w-7 text-success" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Voice Lectures</h3>
              <p className="text-muted-foreground">
                Listen to your notes with natural voice synthesis for better retention
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 ASU Study Hub. Made for ASU Engineering Students.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
