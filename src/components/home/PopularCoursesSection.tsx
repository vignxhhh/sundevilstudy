import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { courses } from '@/data/courses';
import { Clock, BookOpen, ChevronRight, Star, TrendingUp } from 'lucide-react';

import heroMath from '@/assets/hero-math.jpg';
import heroPhysics from '@/assets/hero-physics.jpg';
import heroChemistry from '@/assets/hero-chemistry.jpg';
import heroCse from '@/assets/hero-cse.jpg';
import heroBiology from '@/assets/hero-biology.jpg';
import heroMae from '@/assets/hero-mae.jpg';

const subjectImages: Record<string, string> = {
  math: heroMath,
  physics: heroPhysics,
  chemistry: heroChemistry,
  cse: heroCse,
  biology: heroBiology,
  mae: heroMae,
};

const popularCourses = courses.slice(0, 6);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { 
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const }
  }
};

export default function PopularCoursesSection() {
  const getTotalLessons = (course: typeof courses[0]) => {
    let count = 0;
    course.chapters.forEach(chapter => {
      chapter.topics.forEach(topic => { count += topic.lessons.length; });
    });
    return count;
  };

  const getTotalDuration = (course: typeof courses[0]) => {
    let totalMinutes = 0;
    course.chapters.forEach(chapter => {
      chapter.topics.forEach(topic => {
        topic.lessons.forEach(lesson => {
          const match = lesson.duration.match(/(\d+)/);
          if (match) totalMinutes += parseInt(match[1]);
        });
      });
    });
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
  };

  return (
    <section className="section">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 border border-primary/15">
            <TrendingUp className="h-4 w-4" />
            <span className="font-semibold">Most Popular</span>
          </div>
          <h2 className="section-title">Top Courses</h2>
          <p className="section-subtitle">
            Join hundreds of Sun Devils already studying with these courses
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto"
        >
          {popularCourses.map((course) => (
            <motion.div key={course.id} variants={itemVariants}>
              <Link to={`/course/${course.id}`}>
                <motion.div 
                  className="course-card h-full group glow-border card-shine"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* Course Image */}
                  <div className="course-card-image">
                    <img 
                      src={subjectImages[course.subject] || heroMath}
                      alt={course.title}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-primary/90 text-white backdrop-blur-sm transition-all duration-300 group-hover:bg-primary group-hover:scale-105">
                        {getTotalLessons(course)} lessons
                      </span>
                      <span className="text-xs text-white/80 flex items-center gap-1 font-medium backdrop-blur-sm bg-black/20 px-2 py-1 rounded-full">
                        <Clock className="h-3 w-3" />
                        {getTotalDuration(course)}
                      </span>
                    </div>
                  </div>
                  
                  {/* Course Info */}
                  <div className="p-5">
                    <div className="font-mono text-sm text-primary font-bold mb-1 transition-all duration-300 group-hover:tracking-wider">{course.code}</div>
                    <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors line-clamp-2 mb-3">
                      {course.title}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>{course.chapters.length} chapters</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                        <span className="text-xs font-medium">Popular</span>
                      </div>
                    </div>
                    <Button className="w-full transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-[1.02]" variant="outline" size="sm">
                      Start Learning
                      <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/#subjects-section">
            <Button variant="outline" size="lg" className="rounded-full group transition-all duration-300 hover:scale-105 active:scale-95 px-8 font-semibold border-2">
              View All Courses
              <ChevronRight className="h-5 w-5 ml-1 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
