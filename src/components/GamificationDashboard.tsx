import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Flame, BookOpen, Clock, Trophy, Target, Star, Zap, Award, 
  TrendingUp, Gift, Sparkles, Medal, Crown, X
} from 'lucide-react';
import { useStudyProgress } from '@/hooks/useStudyProgress';
import { courses } from '@/data/courses';
import { cn } from '@/lib/utils';

const GamificationDashboard = () => {
  const { 
    progress, 
    levelProgress, 
    xpToNextLevel, 
    allAchievements,
    newAchievements,
    clearNewAchievements,
    XP_PER_LEVEL
  } = useStudyProgress();
  
  const [showAchievement, setShowAchievement] = useState(false);
  const [currentAchievement, setCurrentAchievement] = useState<typeof allAchievements[0] | null>(null);
  
  // Show achievement popup
  useEffect(() => {
    if (newAchievements.length > 0) {
      setCurrentAchievement(newAchievements[0]);
      setShowAchievement(true);
    }
  }, [newAchievements]);

  const handleCloseAchievement = () => {
    setShowAchievement(false);
    clearNewAchievements();
  };
  
  // Calculate totals
  const totalLessons = courses.reduce((acc, course) => 
    acc + course.chapters.reduce((a, ch) => 
      a + ch.topics.reduce((t, topic) => t + topic.lessons.length, 0), 0), 0);
  
  const completedLessons = progress.completedLessons.length;
  const studyHours = Math.floor(progress.totalStudyTime / 60);
  const studyMinutes = progress.totalStudyTime % 60;
  
  const unlockedBadges = allAchievements.filter(a => progress.badges.includes(a.id));
  const lockedBadges = allAchievements.filter(a => !progress.badges.includes(a.id));

  return (
    <>
      {/* Achievement Popup */}
      <AnimatePresence>
        {showAchievement && currentAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={handleCloseAchievement}
          >
            <motion.div
              initial={{ scale: 0.5, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.5, y: 50 }}
              className="bg-gradient-to-br from-primary via-accent to-primary p-1 rounded-2xl max-w-sm w-full"
              onClick={e => e.stopPropagation()}
            >
              <Card className="p-6 text-center">
                <button
                  onClick={handleCloseAchievement}
                  className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </button>
                
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center"
                >
                  <Trophy className="h-10 w-10 text-white" />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Badge className="mb-2 bg-gradient-to-r from-primary to-accent">
                    <Sparkles className="h-3 w-3 mr-1" />
                    Achievement Unlocked!
                  </Badge>
                  <h3 className="text-2xl font-bold mb-2">{currentAchievement.title}</h3>
                  <p className="text-muted-foreground mb-4">{currentAchievement.description}</p>
                  <div className="flex items-center justify-center gap-2 text-accent">
                    <Zap className="h-5 w-5" />
                    <span className="font-bold text-lg">+{currentAchievement.xpReward} XP</span>
                  </div>
                </motion.div>
                
                <Button onClick={handleCloseAchievement} className="mt-6 w-full">
                  Awesome!
                </Button>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-6">
        {/* Level & XP Card */}
        <Card className="overflow-hidden">
          <div className="bg-gradient-to-r from-primary to-accent p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                    <Crown className="h-8 w-8" />
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-8 h-8 bg-white text-primary text-sm font-bold rounded-full flex items-center justify-center shadow-lg">
                    {progress.level}
                  </span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Level {progress.level}</h2>
                  <p className="text-white/80">
                    {progress.xpPoints.toLocaleString()} XP Total
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">{progress.studyStreak}</div>
                <div className="flex items-center gap-1 text-white/80">
                  <Flame className="h-4 w-4" />
                  Day Streak
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-white/80">
                <span>Progress to Level {progress.level + 1}</span>
                <span>{xpToNextLevel} XP needed</span>
              </div>
              <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-white rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${levelProgress}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>
          
          {/* Quick Stats */}
          <CardContent className="grid grid-cols-3 gap-4 p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{completedLessons}</div>
              <div className="text-xs text-muted-foreground">Lessons</div>
            </div>
            <div className="text-center border-x">
              <div className="text-2xl font-bold text-accent">{studyHours}h {studyMinutes}m</div>
              <div className="text-xs text-muted-foreground">Study Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-success">{unlockedBadges.length}</div>
              <div className="text-xs text-muted-foreground">Badges</div>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Goal */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              <span className="font-semibold">Weekly Goal</span>
            </div>
            <Badge variant={progress.weeklyProgress >= progress.weeklyGoal ? 'default' : 'outline'}>
              {progress.weeklyProgress} / {progress.weeklyGoal} days
            </Badge>
          </div>
          <Progress 
            value={(progress.weeklyProgress / progress.weeklyGoal) * 100} 
            className="h-3"
          />
          <p className="text-xs text-muted-foreground mt-2">
            {progress.weeklyProgress >= progress.weeklyGoal 
              ? "🎉 Weekly goal achieved!" 
              : `Study ${progress.weeklyGoal - progress.weeklyProgress} more days to reach your goal`}
          </p>
        </Card>

        {/* Achievements Grid */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Medal className="h-5 w-5 text-accent" />
              Achievements ({unlockedBadges.length}/{allAchievements.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {/* Unlocked */}
              {unlockedBadges.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="relative p-4 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/30"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mb-2">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <h4 className="font-semibold text-sm">{achievement.title}</h4>
                  <p className="text-xs text-muted-foreground">{achievement.description}</p>
                  <Badge className="absolute top-2 right-2 text-[10px] bg-success">
                    <Star className="h-2 w-2 mr-1" />
                    {achievement.xpReward}
                  </Badge>
                </motion.div>
              ))}
              
              {/* Locked */}
              {lockedBadges.map((achievement) => (
                <div
                  key={achievement.id}
                  className="relative p-4 rounded-xl bg-muted/30 border-2 border-transparent opacity-50"
                >
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mb-2">
                    <Gift className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <h4 className="font-semibold text-sm">{achievement.title}</h4>
                  <p className="text-xs text-muted-foreground">{achievement.description}</p>
                  <Badge variant="outline" className="absolute top-2 right-2 text-[10px]">
                    +{achievement.xpReward}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Daily Rewards Hint */}
        <Card className="p-4 bg-gradient-to-r from-primary/5 to-accent/5">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
              <Gift className="h-6 w-6 text-accent" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold">Daily Streak Bonus</h4>
              <p className="text-sm text-muted-foreground">
                Maintain your streak to earn +{10 * (progress.studyStreak + 1)} bonus XP per lesson!
              </p>
            </div>
            <Flame className="h-8 w-8 text-accent animate-pulse" />
          </div>
        </Card>
      </div>
    </>
  );
};

export default GamificationDashboard;
