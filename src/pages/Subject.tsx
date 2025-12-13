import { useParams, Link } from 'react-router-dom';
import { courses, subjects } from '@/data/courses';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, ArrowLeft, Clock, ChevronRight } from 'lucide-react';

const Subject = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const subject = subjects.find(s => s.id === subjectId);
  const subjectCourses = courses.filter(c => c.subject === subjectId);

  if (!subject) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Subject not found</h2>
          <Link to="/">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    );
  }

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
    return hours > 0 ? `${hours}h ${minutes}min` : `${minutes}min`;
  };

  const getTotalLessons = (course: typeof courses[0]) => {
    let count = 0;
    course.chapters.forEach(chapter => {
      chapter.topics.forEach(topic => {
        count += topic.lessons.length;
      });
    });
    return count;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b">
        <div className="container mx-auto px-4 py-4">
          <Link to="/">
            <Button variant="ghost" className="gap-2 mb-4">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          
          <div className="flex items-center gap-4">
            <div className="text-5xl">{subject.icon}</div>
            <div>
              <h1 className="text-3xl font-bold">{subject.name}</h1>
              <p className="text-muted-foreground mt-1">{subject.description}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Courses Grid */}
      <main className="container mx-auto px-4 py-8">
        <h2 className="text-xl font-semibold mb-6">Available Courses</h2>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {subjectCourses.map((course) => (
            <Link key={course.id} to={`/course/${course.id}`}>
              <Card className="h-full hover:shadow-lg transition-all duration-300 hover:border-primary/50 cursor-pointer group">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-sm font-mono text-primary mb-1">{course.code}</div>
                      <CardTitle className="text-lg group-hover:text-primary transition-colors">
                        {course.title}
                      </CardTitle>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">{course.description}</CardDescription>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <BookOpen className="h-4 w-4" />
                      <span>{course.chapters.length} chapters</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      <span>{getTotalDuration(course)}</span>
                    </div>
                  </div>
                  
                  <div className="mt-3 text-xs text-muted-foreground">
                    {getTotalLessons(course)} lessons total
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Subject;
