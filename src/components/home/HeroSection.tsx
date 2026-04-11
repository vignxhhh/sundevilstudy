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
    <section className="relative overflow-hidden py-20 lg:py-32 mesh-gradient noise-overlay">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] -translate-y-1/2"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3], x: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-accent/12 blur-[120px] translate-y-1/2"
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2], x: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        {/* Geometric decorators */}
        <motion.div
          className="absolute top-20 right-[15%] w-20 h-20 border-2 border-primary/10 rounded-xl"
          animate={{ rotate: [0, 90, 180, 270, 360], scale: [1, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-32 left-[10%] w-14 h-14 border-2 border-accent/15 rounded-full"
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 right-[8%] w-3 h-3 bg-accent/40 rounded-full"
          animate={{ scale: [1, 2, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-primary/25"
            style={{ left: `${10 + i * 11}%`, top: `${15 + (i % 4) * 22}%` }}
            animate={{ 
              y: [0, -40, 0], 
              opacity: [0.15, 0.5, 0.15],
              scale: [1, 1.8, 1]
            }}
            transition={{ duration: 5 + i * 0.7, repeat: Infinity, delay: i * 0.4 }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8 cursor-default border border-primary/20 backdrop-blur-sm"
          >
            <GraduationCap className="h-4 w-4" />
            <span>Arizona State University • Forks Up! 🔱</span>
            <Sparkles className="h-3.5 w-3.5 animate-pulse text-accent" />
          </motion.div>
          
          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-[1.05] tracking-tight text-balance text-foreground"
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
            className="text-lg md:text-xl text-foreground/70 mb-10 max-w-2xl mx-auto leading-relaxed"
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
            <div className="relative mx-auto max-w-xl">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-2xl blur-lg opacity-60" />
              <div className="relative">
                <CourseSearch className="w-full" />
              </div>
            </div>
          </motion.div>
          
          {/* CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button 
                size="lg" 
                onClick={onStartLearning} 
                className="group rounded-full gradient-bg hover:opacity-90 transition-all duration-300 text-lg px-10 py-7 gap-3 shadow-lg hover:shadow-xl font-semibold glow-primary text-white"
              >
                <PlayCircle className="h-5 w-5" />
                Browse Courses
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={onPracticeQuiz} 
                className="group rounded-full text-lg px-10 py-7 gap-3 transition-all duration-300 font-semibold border-2 text-foreground bg-card/80 backdrop-blur-sm hover:bg-card"
              >
                Try a Practice Quiz
                <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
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
                whileHover={{ scale: 1.08, y: -6 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="glass-card p-5 cursor-default card-shine group"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-2 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-primary dark:text-primary">
                  <AnimatedCounter end={stat.value} duration={1500 + i * 300} suffix={stat.suffix} />
                </div>
                <div className="text-xs md:text-sm text-muted-foreground mt-1 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
