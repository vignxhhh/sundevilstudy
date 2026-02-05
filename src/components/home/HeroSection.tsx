import { Button } from '@/components/ui/button';
import { PlayCircle, ChevronRight, GraduationCap, Sparkles, BookOpen } from 'lucide-react';
import AnimatedCounter from '@/components/AnimatedCounter';
import CourseSearch from '@/components/CourseSearch';
import { courses } from '@/data/courses';

interface HeroSectionProps {
  onStartLearning: () => void;
  onExploreCourses: () => void;
  totalLessons: number;
}

export default function HeroSection({
  onStartLearning,
  onExploreCourses,
  totalLessons
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden py-16 lg:py-28">
      {/* Background gradient orbs - ASU Maroon & Gold */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="hero-gradient-orb top-0 left-1/4 w-[500px] h-[500px] bg-primary/15 -translate-y-1/2 animate-pulse" />
        <div className="hero-gradient-orb bottom-0 right-1/4 w-[400px] h-[400px] bg-accent/20 translate-y-1/2 animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="hero-gradient-orb top-1/2 right-0 w-[300px] h-[300px] bg-primary/10 translate-x-1/2 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 animate-fade-in hover:scale-105 transition-transform duration-300 cursor-default">
            <GraduationCap className="h-4 w-4" />
            <span>Arizona State University • Forks Up! 🔱</span>
          </div>
          
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight text-balance animate-fade-in">
            Study smarter for
            <br />
            <span className="inline-block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
              ASU Engineering
            </span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Notes, flashcards, practice tests, and AI study tools in one place. 
            Built for busy students—find what you need in seconds.
          </p>
          
          {/* Search Bar */}
          <div className="mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <CourseSearch className="mx-auto max-w-xl" />
          </div>
          
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Button 
              size="lg" 
              onClick={onStartLearning} 
              className="group rounded-full gradient-bg hover:opacity-90 transition-all duration-300 text-lg px-8 py-6 gap-2 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
            >
              <PlayCircle className="h-5 w-5" />
              Browse Courses
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={onExploreCourses} 
              className="group rounded-full text-lg px-8 py-6 gap-2 hover:bg-secondary transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Try a Practice Quiz
              <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="stat-card hover:scale-105 transition-transform duration-300 hover:shadow-lg">
              <div className="stat-card-value">
                <AnimatedCounter end={courses.length} duration={1500} suffix="+" />
              </div>
              <div className="stat-card-label">Courses</div>
            </div>
            <div className="stat-card hover:scale-105 transition-transform duration-300 hover:shadow-lg">
              <div className="stat-card-value">
                <AnimatedCounter end={totalLessons} duration={2000} suffix="+" />
              </div>
              <div className="stat-card-label">Lessons</div>
            </div>
            <div className="stat-card hover:scale-105 transition-transform duration-300 hover:shadow-lg">
              <div className="stat-card-value">
                <AnimatedCounter end={500} duration={1800} suffix="+" />
              </div>
              <div className="stat-card-label">Flashcards</div>
            </div>
            <div className="stat-card hover:scale-105 transition-transform duration-300 hover:shadow-lg">
              <div className="stat-card-value flex items-center justify-center gap-1">
                <Sparkles className="h-5 w-5" />
                <span>7</span>
              </div>
              <div className="stat-card-label">Disciplines</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}