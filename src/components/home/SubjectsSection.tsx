import SubjectIcon from '@/components/SubjectIcon';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { subjects, courses } from '@/data/courses';
import { ChevronRight, Compass, ArrowRight } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.92 },
  visible: { 
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.45, ease: "easeOut" as const }
  }
};

export default function SubjectsSection() {
  return (
    <section id="subjects-section" className="section">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium mb-4 border border-accent/15">
            <Compass className="h-4 w-4" />
            Explore
          </div>
          <h2 className="section-title">Browse by Subject</h2>
          <p className="section-subtitle">
            Select a discipline to explore courses, notes, and study materials
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-6xl mx-auto"
        >
          {subjects.map((subject) => {
            const subjectCourses = courses.filter(c => c.subject === subject.id);
            const totalLessons = subjectCourses.reduce((acc, course) => 
              acc + course.chapters.reduce((a, ch) => 
                a + ch.topics.reduce((t, topic) => t + topic.lessons.length, 0), 0), 0);
            
            return (
              <motion.div key={subject.id} variants={itemVariants}>
                <Link to={`/subject/${subject.id}`}>
                  <Card className="h-full course-card group glow-border card-shine">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <motion.div 
                          className="text-4xl p-2 rounded-xl bg-secondary/50"
                          whileHover={{ scale: 1.3, rotate: 10 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <SubjectIcon icon={subject.icon} />
                        </motion.div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground transition-all duration-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-primary" />
                      </div>
                      <CardTitle className="text-lg group-hover:text-primary transition-colors mt-3">
                        {subject.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
                        {subject.description}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="badge-primary text-xs py-0.5 px-2.5 transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                          {subjectCourses.length} courses
                        </span>
                        <span className="font-medium">{totalLessons} lessons</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
