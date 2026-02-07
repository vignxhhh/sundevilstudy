import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { courses } from '@/data/courses';
import { 
  BookOpen, Clock, ChevronRight, Star, Target, 
  GraduationCap, Route, CheckCircle2, Lock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface LearningPathStep {
  courseId: string;
  title: string;
  code: string;
  subject: string;
  lessonsCount: number;
  completed: number;
  isPrerequisite: boolean;
  prerequisites: string[];
}

const LEARNING_PATHS = {
  'mechanical': {
    name: 'Mechanical Engineering',
    description: 'Complete path from fundamentals to advanced mechanics',
    courses: ['statics', 'dynamics', 'materials', 'thermodynamics', 'fluids'],
    color: 'from-blue-500 to-cyan-500'
  },
  'electrical': {
    name: 'Electrical Engineering',
    description: 'Master circuits, signals, and power systems',
    courses: ['circuits-1', 'circuits-2', 'signals', 'electronics'],
    color: 'from-amber-500 to-orange-500'
  },
  'computer-science': {
    name: 'Computer Science',
    description: 'Programming fundamentals to algorithms',
    courses: ['intro-programming', 'data-structures', 'algorithms'],
    color: 'from-purple-500 to-pink-500'
  },
  'math-foundations': {
    name: 'Mathematics Foundations',
    description: 'Essential math for all engineering disciplines',
    courses: ['calc-1', 'calc-2', 'calc-3', 'diff-eq', 'linear-algebra'],
    color: 'from-emerald-500 to-teal-500'
  },
  'physics-core': {
    name: 'Physics Core',
    description: 'Classical and modern physics fundamentals',
    courses: ['physics-1', 'physics-2'],
    color: 'from-red-500 to-rose-500'
  }
};

const PersonalizedLearningPaths = () => {
  const [selectedPath, setSelectedPath] = useState<string | null>(null);
  const [completedCourses] = useState<string[]>([]);

  // Get course details
  const getPathDetails = (pathId: string) => {
    const path = LEARNING_PATHS[pathId as keyof typeof LEARNING_PATHS];
    if (!path) return null;
    
    const pathCourses = path.courses.map((courseId, index) => {
      const course = courses.find(c => c.id === courseId);
      if (!course) return null;
      
      const lessonsCount = course.chapters.reduce((acc, ch) =>
        acc + ch.topics.reduce((a, t) => a + t.lessons.length, 0), 0);
      
      return {
        courseId: course.id,
        title: course.title,
        code: course.code,
        subject: course.subject,
        lessonsCount,
        completed: 0, // Would come from user progress
        isPrerequisite: index < path.courses.length - 1,
        prerequisites: path.courses.slice(0, index)
      };
    }).filter(Boolean) as LearningPathStep[];
    
    return { ...path, courses: pathCourses };
  };

  const selectedPathDetails = selectedPath ? getPathDetails(selectedPath) : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-3"
        >
          <Route className="h-8 w-8 text-primary" />
          <h2 className="text-3xl font-bold">Learning Paths</h2>
        </motion.div>
        <p className="text-muted-foreground">
          Structured courses designed to build expertise step-by-step
        </p>
      </div>

      {/* Path Selection */}
      {!selectedPath && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(LEARNING_PATHS).map(([id, path], index) => {
            const details = getPathDetails(id);
            const totalLessons = details?.courses.reduce((acc, c) => acc + c.lessonsCount, 0) || 0;
            const completedLessons = details?.courses.reduce((acc, c) => acc + c.completed, 0) || 0;
            const progress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
            
            return (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card 
                  className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group overflow-hidden"
                  onClick={() => setSelectedPath(id)}
                >
                  <div className={cn("h-2 bg-gradient-to-r", path.color)} />
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <GraduationCap className="h-6 w-6 text-primary" />
                      </div>
                      <Badge variant="outline">
                        {details?.courses.length || 0} courses
                      </Badge>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2">{path.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{path.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{Math.round(progress)}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                    
                    <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
                      <BookOpen className="h-4 w-4" />
                      <span>{totalLessons} lessons</span>
                      <span className="mx-2">•</span>
                      <Clock className="h-4 w-4" />
                      <span>~{Math.round(totalLessons * 0.15)}h</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Selected Path Details */}
      {selectedPath && selectedPathDetails && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* Back Button & Header */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => setSelectedPath(null)}>
              ← Back
            </Button>
            <div>
              <h3 className="text-2xl font-bold">{selectedPathDetails.name}</h3>
              <p className="text-muted-foreground">{selectedPathDetails.description}</p>
            </div>
          </div>

          {/* Course Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
            
            <div className="space-y-6">
              {selectedPathDetails.courses.map((course, index) => {
                const isCompleted = completedCourses.includes(course.courseId);
                const isLocked = course.prerequisites.some(p => !completedCourses.includes(p));
                const progress = course.lessonsCount > 0 
                  ? (course.completed / course.lessonsCount) * 100 
                  : 0;
                
                return (
                  <motion.div
                    key={course.courseId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative pl-16"
                  >
                    {/* Timeline Node */}
                    <div className={cn(
                      "absolute left-4 w-5 h-5 rounded-full border-2 bg-background",
                      isCompleted && "bg-success border-success",
                      !isCompleted && !isLocked && "border-primary",
                      isLocked && "border-muted-foreground"
                    )}>
                      {isCompleted && (
                        <CheckCircle2 className="h-4 w-4 text-success-foreground -mt-0.5 -ml-0.5" />
                      )}
                      {isLocked && (
                        <Lock className="h-3 w-3 text-muted-foreground ml-0.5 mt-0.5" />
                      )}
                    </div>
                    
                    <Card className={cn(
                      "transition-all duration-300",
                      isLocked && "opacity-50",
                      !isLocked && "hover:shadow-md"
                    )}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <Badge variant="outline" className="text-xs">
                                {course.code}
                              </Badge>
                              {isCompleted && (
                                <Badge className="bg-success text-success-foreground text-xs">
                                  Completed
                                </Badge>
                              )}
                              {course.isPrerequisite && !isCompleted && (
                                <Badge variant="secondary" className="text-xs">
                                  Prerequisite
                                </Badge>
                              )}
                            </div>
                            <h4 className="font-semibold">{course.title}</h4>
                            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <BookOpen className="h-3 w-3" />
                                {course.lessonsCount} lessons
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                ~{Math.round(course.lessonsCount * 9)} min
                              </span>
                            </div>
                            
                            {progress > 0 && progress < 100 && (
                              <div className="mt-3">
                                <Progress value={progress} className="h-1.5" />
                                <span className="text-xs text-muted-foreground">
                                  {Math.round(progress)}% complete
                                </span>
                              </div>
                            )}
                          </div>
                          
                          <Link to={isLocked ? '#' : `/course/${course.courseId}`}>
                            <Button 
                              variant={isCompleted ? "outline" : "default"}
                              disabled={isLocked}
                              className="ml-4"
                            >
                              {isCompleted ? 'Review' : isLocked ? 'Locked' : 'Start'}
                              <ChevronRight className="h-4 w-4 ml-1" />
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Path Stats */}
          <Card className="p-4 bg-gradient-to-r from-primary/5 to-accent/5">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">
                  {selectedPathDetails.courses.length}
                </div>
                <div className="text-sm text-muted-foreground">Courses</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">
                  {selectedPathDetails.courses.reduce((acc, c) => acc + c.lessonsCount, 0)}
                </div>
                <div className="text-sm text-muted-foreground">Total Lessons</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-success">
                  {completedCourses.filter(c => 
                    selectedPathDetails.courses.some(pc => pc.courseId === c)
                  ).length}
                </div>
                <div className="text-sm text-muted-foreground">Completed</div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

export default PersonalizedLearningPaths;
