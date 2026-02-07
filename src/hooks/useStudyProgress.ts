import { useState, useEffect, useCallback } from 'react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  requirement: { type: 'lessons' | 'streak' | 'time' | 'xp'; count: number };
  unlockedAt?: number;
}

interface StudyProgress {
  completedLessons: string[];
  completedTopics: string[];
  bookmarkedLessons: string[];
  studyStreak: number;
  lastStudyDate: string | null;
  totalStudyTime: number; // in minutes
  xpPoints: number;
  level: number;
  badges: string[];
  weeklyGoal: number;
  weeklyProgress: number;
}

const STORAGE_KEY = 'study-progress';
const XP_PER_LESSON = 50;
const XP_PER_MINUTE = 2;
const XP_PER_LEVEL = 500;

const ALL_ACHIEVEMENTS: Achievement[] = [
  { id: 'first-lesson', title: 'First Step', description: 'Complete your first lesson', xpReward: 100, requirement: { type: 'lessons', count: 1 } },
  { id: 'ten-lessons', title: 'Getting Started', description: 'Complete 10 lessons', xpReward: 250, requirement: { type: 'lessons', count: 10 } },
  { id: 'fifty-lessons', title: 'Dedicated Learner', description: 'Complete 50 lessons', xpReward: 500, requirement: { type: 'lessons', count: 50 } },
  { id: 'hundred-lessons', title: 'Knowledge Seeker', description: 'Complete 100 lessons', xpReward: 1000, requirement: { type: 'lessons', count: 100 } },
  { id: 'streak-3', title: 'On Fire', description: '3-day study streak', xpReward: 150, requirement: { type: 'streak', count: 3 } },
  { id: 'streak-7', title: 'Week Warrior', description: '7-day study streak', xpReward: 300, requirement: { type: 'streak', count: 7 } },
  { id: 'streak-30', title: 'Unstoppable', description: '30-day study streak', xpReward: 750, requirement: { type: 'streak', count: 30 } },
  { id: 'hour-study', title: 'Time Investor', description: 'Study for 1 hour total', xpReward: 200, requirement: { type: 'time', count: 60 } },
  { id: 'five-hours', title: 'Marathon Learner', description: 'Study for 5 hours total', xpReward: 400, requirement: { type: 'time', count: 300 } },
  { id: 'level-5', title: 'Rising Star', description: 'Reach Level 5', xpReward: 500, requirement: { type: 'xp', count: 2500 } },
  { id: 'level-10', title: 'Scholar', description: 'Reach Level 10', xpReward: 1000, requirement: { type: 'xp', count: 5000 } },
];

const getDefaultProgress = (): StudyProgress => ({
  completedLessons: [],
  completedTopics: [],
  bookmarkedLessons: [],
  studyStreak: 0,
  lastStudyDate: null,
  totalStudyTime: 0,
  xpPoints: 0,
  level: 1,
  badges: [],
  weeklyGoal: 5,
  weeklyProgress: 0
});

export const useStudyProgress = () => {
  const [progress, setProgress] = useState<StudyProgress>(getDefaultProgress);
  const [newAchievements, setNewAchievements] = useState<Achievement[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Migrate old data format
        const migrated = {
          ...getDefaultProgress(),
          ...parsed
        };
        setProgress(migrated);
        
        // Check study streak
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        
        if (parsed.lastStudyDate !== today && parsed.lastStudyDate !== yesterday) {
          setProgress(prev => ({ ...prev, studyStreak: 0 }));
        }
      } catch (e) {
        console.error('Failed to parse study progress:', e);
      }
    }
  }, []);

  const saveProgress = useCallback((newProgress: StudyProgress) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
    setProgress(newProgress);
  }, []);

  // Check for new achievements
  const checkAchievements = useCallback((currentProgress: StudyProgress): Achievement[] => {
    const newlyUnlocked: Achievement[] = [];
    
    ALL_ACHIEVEMENTS.forEach(achievement => {
      if (currentProgress.badges.includes(achievement.id)) return;
      
      let unlocked = false;
      switch (achievement.requirement.type) {
        case 'lessons':
          unlocked = currentProgress.completedLessons.length >= achievement.requirement.count;
          break;
        case 'streak':
          unlocked = currentProgress.studyStreak >= achievement.requirement.count;
          break;
        case 'time':
          unlocked = currentProgress.totalStudyTime >= achievement.requirement.count;
          break;
        case 'xp':
          unlocked = currentProgress.xpPoints >= achievement.requirement.count;
          break;
      }
      
      if (unlocked) {
        newlyUnlocked.push(achievement);
      }
    });
    
    return newlyUnlocked;
  }, []);

  const markLessonComplete = useCallback((lessonId: string) => {
    const today = new Date().toDateString();
    setProgress(prev => {
      if (prev.completedLessons.includes(lessonId)) {
        return prev;
      }
      
      const isNewDay = prev.lastStudyDate !== today;
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      
      // Calculate streak
      let newStreak = prev.studyStreak;
      if (isNewDay) {
        if (prev.lastStudyDate === yesterday || prev.lastStudyDate === null) {
          newStreak = prev.studyStreak + 1;
        } else {
          newStreak = 1;
        }
      }
      
      // Calculate XP and level
      const xpGained = XP_PER_LESSON + (newStreak > 1 ? 10 * newStreak : 0);
      const newXP = prev.xpPoints + xpGained;
      const newLevel = Math.floor(newXP / XP_PER_LEVEL) + 1;
      
      const newProgress: StudyProgress = {
        ...prev,
        completedLessons: [...new Set([...prev.completedLessons, lessonId])],
        studyStreak: newStreak,
        lastStudyDate: today,
        xpPoints: newXP,
        level: newLevel,
        weeklyProgress: isNewDay ? prev.weeklyProgress + 1 : prev.weeklyProgress
      };
      
      // Check achievements
      const newBadges = checkAchievements(newProgress);
      if (newBadges.length > 0) {
        newProgress.badges = [...prev.badges, ...newBadges.map(a => a.id)];
        newProgress.xpPoints += newBadges.reduce((sum, a) => sum + a.xpReward, 0);
        newProgress.level = Math.floor(newProgress.xpPoints / XP_PER_LEVEL) + 1;
        setNewAchievements(newBadges);
      }
      
      saveProgress(newProgress);
      return newProgress;
    });
  }, [saveProgress, checkAchievements]);

  const toggleBookmark = useCallback((lessonId: string) => {
    setProgress(prev => {
      const isBookmarked = prev.bookmarkedLessons.includes(lessonId);
      const newProgress = {
        ...prev,
        bookmarkedLessons: isBookmarked 
          ? prev.bookmarkedLessons.filter(id => id !== lessonId)
          : [...prev.bookmarkedLessons, lessonId],
      };
      saveProgress(newProgress);
      return newProgress;
    });
  }, [saveProgress]);

  const addStudyTime = useCallback((minutes: number) => {
    const today = new Date().toDateString();
    setProgress(prev => {
      const xpGained = minutes * XP_PER_MINUTE;
      const newXP = prev.xpPoints + xpGained;
      const newLevel = Math.floor(newXP / XP_PER_LEVEL) + 1;
      
      const newProgress: StudyProgress = {
        ...prev,
        totalStudyTime: prev.totalStudyTime + minutes,
        lastStudyDate: today,
        xpPoints: newXP,
        level: newLevel
      };
      
      // Check achievements
      const newBadges = checkAchievements(newProgress);
      if (newBadges.length > 0) {
        newProgress.badges = [...prev.badges, ...newBadges.map(a => a.id)];
        newProgress.xpPoints += newBadges.reduce((sum, a) => sum + a.xpReward, 0);
        setNewAchievements(newBadges);
      }
      
      saveProgress(newProgress);
      return newProgress;
    });
  }, [saveProgress, checkAchievements]);

  const isLessonComplete = useCallback((lessonId: string) => {
    return progress.completedLessons.includes(lessonId);
  }, [progress.completedLessons]);

  const isBookmarked = useCallback((lessonId: string) => {
    return progress.bookmarkedLessons.includes(lessonId);
  }, [progress.bookmarkedLessons]);

  const setWeeklyGoal = useCallback((goal: number) => {
    setProgress(prev => {
      const updated = { ...prev, weeklyGoal: goal };
      saveProgress(updated);
      return updated;
    });
  }, [saveProgress]);

  const clearNewAchievements = useCallback(() => {
    setNewAchievements([]);
  }, []);

  // Calculate XP progress to next level
  const xpToNextLevel = XP_PER_LEVEL - (progress.xpPoints % XP_PER_LEVEL);
  const levelProgress = ((progress.xpPoints % XP_PER_LEVEL) / XP_PER_LEVEL) * 100;

  return {
    progress,
    markLessonComplete,
    toggleBookmark,
    addStudyTime,
    isLessonComplete,
    isBookmarked,
    setWeeklyGoal,
    newAchievements,
    clearNewAchievements,
    xpToNextLevel,
    levelProgress,
    allAchievements: ALL_ACHIEVEMENTS,
    XP_PER_LESSON,
    XP_PER_LEVEL
  };
};

export default useStudyProgress;
