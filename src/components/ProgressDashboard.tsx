import { useState, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Flame, BookOpen, Clock, Trophy, Target, Star, Zap, Award, TrendingUp } from 'lucide-react';
import { useStudyProgress } from '@/hooks/useStudyProgress';
import { courses } from '@/data/courses';
import { cn } from '@/lib/utils';
import StudyHeatmap from '@/components/StudyHeatmap';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  requirement: number;
  type: 'lessons' | 'streak' | 'time';
  unlocked: boolean;
}

const ProgressDashboard = () => {
  const { progress } = useStudyProgress();
  const [animate, setAnimate] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  
  useEffect(() => {
    setAnimate(true);
  }, []);
  
  // Calculate total available lessons
  const totalLessons = courses.reduce((acc, course) => 
    acc + course.chapters.reduce((a, ch) => 
      a + ch.topics.reduce((t, topic) => t + topic.lessons.length, 0), 0), 0);
  
  const completedLessons = progress.completedLessons.length;
  const completionPercentage = Math.round((completedLessons / totalLessons) * 100);
  const studyHours = Math.floor(progress.totalStudyTime / 60);
  const studyMinutes = progress.totalStudyTime % 60;
  
  // Define achievements
  const achievements: Achievement[] = [
    {
      id: 'first-lesson',
      title: 'First Step',
      description: 'Complete your first lesson',
      icon: <Star className="h-5 w-5" />,
      requirement: 1,
      type: 'lessons',
      unlocked: completedLessons >= 1
    },
    {
      id: 'ten-lessons',
      title: 'Getting Started',
      description: 'Complete 10 lessons',
      icon: <BookOpen className="h-5 w-5" />,
      requirement: 10,
      type: 'lessons',
      unlocked: completedLessons >= 10
    },
    {
      id: 'fifty-lessons',
      title: 'Dedicated Learner',
      description: 'Complete 50 lessons',
      icon: <Target className="h-5 w-5" />,
      requirement: 50,
      type: 'lessons',
      unlocked: completedLessons >= 50
    },
    {
      id: 'hundred-lessons',
      title: 'Knowledge Seeker',
      description: 'Complete 100 lessons',
      icon: <Trophy className="h-5 w-5" />,
      requirement: 100,
      type: 'lessons',
      unlocked: completedLessons >= 100
    },
    {
      id: 'streak-3',
      title: 'On Fire',
      description: '3-day study streak',
      icon: <Flame className="h-5 w-5" />,
      requirement: 3,
      type: 'streak',
      unlocked: progress.studyStreak >= 3
    },
    {
      id: 'streak-7',
      title: 'Week Warrior',
      description: '7-day study streak',
      icon: <Zap className="h-5 w-5" />,
      requirement: 7,
      type: 'streak',
      unlocked: progress.studyStreak >= 7
    },
    {
      id: 'streak-30',
      title: 'Unstoppable',
      description: '30-day study streak',
      icon: <Award className="h-5 w-5" />,
      requirement: 30,
      type: 'streak',
      unlocked: progress.studyStreak >= 30
    },
    {
      id: 'hour-study',
      title: 'Time Investor',
      description: 'Study for 1 hour total',
      icon: <Clock className="h-5 w-5" />,
      requirement: 60,
      type: 'time',
      unlocked: progress.totalStudyTime >= 60
    }
  ];
  
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className={cn(
          "transition-all duration-500 hover-card-lift motion-reduce:transition-none motion-reduce:transform-none",
          animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )} style={{ transitionDelay: prefersReducedMotion ? '0ms' : '0ms' }}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Flame className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{progress.studyStreak}</p>
                <p className="text-sm text-muted-foreground">Day Streak</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className={cn(
          "transition-all duration-500 hover-card-lift motion-reduce:transition-none motion-reduce:transform-none",
          animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )} style={{ transitionDelay: prefersReducedMotion ? '0ms' : '100ms' }}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold">{completedLessons}</p>
                <p className="text-sm text-muted-foreground">Lessons Done</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className={cn(
          "transition-all duration-500 hover-card-lift motion-reduce:transition-none motion-reduce:transform-none",
          animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )} style={{ transitionDelay: prefersReducedMotion ? '0ms' : '200ms' }}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                <Clock className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">{studyHours}h {studyMinutes}m</p>
                <p className="text-sm text-muted-foreground">Study Time</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className={cn(
          "transition-all duration-500 hover-card-lift motion-reduce:transition-none motion-reduce:transform-none",
          animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )} style={{ transitionDelay: prefersReducedMotion ? '0ms' : '300ms' }}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                <Trophy className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">{unlockedCount}/{achievements.length}</p>
                <p className="text-sm text-muted-foreground">Achievements</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Study Activity Heatmap */}
      <StudyHeatmap />
      
      {/* Overall Progress */}
      <Card className={cn(
        "transition-all duration-500 motion-reduce:transition-none motion-reduce:transform-none",
        animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      )} style={{ transitionDelay: prefersReducedMotion ? '0ms' : '400ms' }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Overall Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Course Completion</span>
              <span className="font-medium">{completionPercentage}%</span>
            </div>
            <Progress value={completionPercentage} className="h-3" />
            <p className="text-xs text-muted-foreground mt-2">
              {completedLessons} of {totalLessons} lessons completed
            </p>
          </div>
        </CardContent>
      </Card>
      
      {/* Achievements */}
      <Card className={cn(
        "transition-all duration-500 motion-reduce:transition-none motion-reduce:transform-none",
        animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      )} style={{ transitionDelay: prefersReducedMotion ? '0ms' : '500ms' }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-accent" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.id}
                className={cn(
                  "relative p-4 rounded-xl border-2 transition-all duration-300",
                  achievement.unlocked 
                    ? "bg-gradient-to-br from-primary/10 to-accent/10 border-primary/30" 
                    : "bg-muted/30 border-transparent opacity-50 grayscale"
                )}
                style={{ 
                  animationDelay: prefersReducedMotion ? '0ms' : `${index * 50}ms`,
                  animation: animate && !prefersReducedMotion ? 'fadeInUp 0.5s ease forwards' : undefined
                }}
              >
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center mb-2",
                  achievement.unlocked ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                )}>
                  {achievement.icon}
                </div>
                <h4 className="font-semibold text-sm">{achievement.title}</h4>
                <p className="text-xs text-muted-foreground mt-1">{achievement.description}</p>
                {achievement.unlocked && (
                  <Badge className="absolute top-2 right-2 bg-success text-success-foreground text-[10px]">
                    Unlocked
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProgressDashboard;
