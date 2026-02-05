import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { subjects, courses } from '@/data/courses';
import { ChevronRight } from 'lucide-react';

export default function SubjectsSection() {
  return (
    <section id="subjects-section" className="section">
      <div className="container mx-auto px-4">
        <div className="section-header">
          <h2 className="section-title">Browse by Subject</h2>
          <p className="section-subtitle">
            Select a discipline to explore available courses and study materials
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-6xl mx-auto">
          {subjects.map((subject, index) => {
            const subjectCourses = courses.filter(c => c.subject === subject.id);
            const totalLessons = subjectCourses.reduce((acc, course) => 
              acc + course.chapters.reduce((a, ch) => 
                a + ch.topics.reduce((t, topic) => t + topic.lessons.length, 0), 0), 0);
            
            return (
              <Link key={subject.id} to={`/subject/${subject.id}`}>
                <Card 
                  className="h-full course-card group animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="text-4xl transition-all duration-300 group-hover:scale-125 group-hover:rotate-6">
                        {subject.icon}
                      </div>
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
            );
          })}
        </div>
      </div>
    </section>
  );
}