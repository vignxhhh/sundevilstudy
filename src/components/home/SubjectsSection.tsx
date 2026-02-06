import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { subjects, courses } from '@/data/courses';
import { ChevronRight } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const
    }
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
          <h2 className="section-title">Browse by Subject</h2>
          <p className="section-subtitle">
            Select a discipline to explore available courses and study materials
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
                  <Card className="h-full course-card group">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <motion.div 
                          className="text-4xl"
                          whileHover={{ scale: 1.2, rotate: 6 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          {subject.icon}
                        </motion.div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:translate-x-2 group-hover:text-primary" />
                      </div>
                      <CardTitle className="text-lg group-hover:text-primary transition-colors mt-3">
                        {subject.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {subject.description}
                      </p>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="badge-primary text-xs py-0.5 px-2 transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                          {subjectCourses.length} courses
                        </span>
                        <span>{totalLessons} lessons</span>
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