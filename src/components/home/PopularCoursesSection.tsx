import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { courses } from '@/data/courses';
import { Clock, BookOpen, ChevronRight, Star } from 'lucide-react';

// Import hero images
import heroMath from '@/assets/hero-math.jpg';
import heroPhysics from '@/assets/hero-physics.jpg';
import heroChemistry from '@/assets/hero-chemistry.jpg';
import heroCse from '@/assets/hero-cse.jpg';

const subjectImages: Record<string, string> = {
  math: heroMath,
  physics: heroPhysics,
  chemistry: heroChemistry,
  cse: heroCse,
};

// Get most popular courses (first 6)
const popularCourses = courses.slice(0, 6);

export default function PopularCoursesSection() {
  const getTotalLessons = (course: typeof courses[0]) => {
    let count = 0;
    course.chapters.forEach(chapter => {
      chapter.topics.forEach(topic => {
        count += topic.lessons.length;
      });
    });
    return count;
  };

  const getTotalDuration = (course: typeof courses[0]) => {
    let totalMinutes = 0;
    course.chapters.forEach(chapter => {
      chapter.topics.forEach(topic => {
        topic.lessons.forEach(lesson => {
          const match = lesson.duration.match(/(\d+)/);
          if (match) {
            totalMinutes += parseInt(match[1]);
          }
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
        <div className="section-header">
          <div className="flex items-center justify-center gap-2 mb-4 animate-fade-in">
            <Star className="h-5 w-5 text-accent fill-accent animate-pulse" />
            <span className="text-sm font-medium text-accent">Most Popular</span>
          </div>
          <h2 className="section-title">Top Courses</h2>
          <p className="section-subtitle">
            Join hundreds of Sun Devils already studying with these courses
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {popularCourses.map((course, index) => (
            <Link 
              key={course.id} 
              to={`/course/${course.id}`}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="course-card h-full group">
                {/* Course Image */}
                <div className="course-card-image">
                  <img 
                    src={subjectImages[course.subject] || heroMath}
                    alt={course.title}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/90 text-white transition-all duration-300 group-hover:bg-primary group-hover:scale-105">
                      {getTotalLessons(course)} lessons
                    </span>
                    <span className="text-xs text-white/80 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {getTotalDuration(course)}
                    </span>
                  </div>
                </div>
                
                {/* Course Info */}
                <div className="p-4">
                  <div className="font-mono text-sm text-primary font-semibold mb-1 transition-all duration-300 group-hover:tracking-wider">{course.code}</div>
                  <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors line-clamp-2 mb-2">
                    {course.title}
                  </h3>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{course.chapters.length} chapters</span>
                    </div>
                  </div>
                  <Button className="w-full transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-[1.02]" variant="outline" size="sm">
                    Start Learning
                    <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/#subjects-section">
            <Button variant="outline" size="lg" className="rounded-full group transition-all duration-300 hover:scale-105 active:scale-95">
              View All Courses
              <ChevronRight className="h-5 w-5 ml-1 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}