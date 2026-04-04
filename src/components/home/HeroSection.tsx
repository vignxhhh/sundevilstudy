import { Button } from '@/components/ui/button';
import { PlayCircle, ChevronRight, GraduationCap, Sparkles, BookOpen, Users, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedCounter from '@/components/AnimatedCounter';
import CourseSearch from '@/components/CourseSearch';
import { courses } from '@/data/courses';

interface HeroSectionProps {
  onStartLearning: () => void;
  onExploreCourses: () => void;
  onPracticeQuiz: () => void;
  totalLessons: number;
}

export default function HeroSection({
  onStartLearning,
  onExploreCourses,
  onPracticeQuiz,
  totalLessons
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="hero-gradient-orb top-0 left-1/4 w-[600px] h-[600px] bg-primary/12 -translate-y-1/2"
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="hero-gradient-orb bottom-0 right-1/4 w-[500px] h-[500px] bg-accent/15 translate-y-1/2"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div 
          className="hero-gradient-orb top-1/3 right-0 w-[400px] h-[400px] bg-primary/8 translate-x-1/2"
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-primary/20"
            style={{ left: `${15 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
            animate={{ 
              y: [0, -30, 0], 
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.5, 1]
            }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8 hover:scale-105 transition-transform duration-300 cursor-default border border-primary/20"
          >
            <GraduationCap className="h-4 w-4" />
            <span>Arizona State University • Forks Up! 🔱</span>
          </motion.div>
          
          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-[1.05] tracking-tight text-balance"
          >
            Study smarter for
            <br />
            <span className="inline-block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
              ASU Engineering
            </span>
          </motion.h1>
          
          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Notes, flashcards, practice tests, and AI study tools in one place. 
            Built for busy students—find what you need in seconds.
          </motion.p>
          
          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-10"
          >
            <CourseSearch className="mx-auto max-w-xl" />
          </motion.div>
          
          {/* CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
          >
            <Button 
              size="lg" 
              onClick={onStartLearning} 
              className="group rounded-full gradient-bg hover:opacity-90 transition-all duration-300 text-lg px-10 py-7 gap-3 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 font-semibold"
            >
              <PlayCircle className="h-5 w-5" />
              Browse Courses
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={onExploreCourses} 
              className="group rounded-full text-lg px-10 py-7 gap-3 hover:bg-secondary transition-all duration-300 hover:scale-105 active:scale-95 font-semibold border-2"
            >
              Try a Practice Quiz
              <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>

          {/* Stats Row */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-3xl mx-auto"
          >
            {[
              { value: courses.length, suffix: '+', label: 'Courses', icon: BookOpen },
              { value: totalLessons, suffix: '+', label: 'Lessons', icon: Sparkles },
              { value: 500, suffix: '+', label: 'Flashcards', icon: Award },
              { value: 9, suffix: '', label: 'Disciplines', icon: Users },
            ].map((stat, i) => (
              <motion.div 
                key={stat.label}
                whileHover={{ scale: 1.08, y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="stat-card hover:shadow-lg hover:border-primary/30 cursor-default"
              >
                <stat.icon className="h-5 w-5 text-primary mb-1" />
                <div className="stat-card-value">
                  <AnimatedCounter end={stat.value} duration={1500 + i * 300} suffix={stat.suffix} />
                </div>
                <div className="stat-card-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
