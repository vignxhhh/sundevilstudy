import { useState, useEffect, useCallback } from 'react';

interface StudyProgress {
  completedLessons: string[];
  completedTopics: string[];
  bookmarkedLessons: string[];
  studyStreak: number;
  lastStudyDate: string | null;
  totalStudyTime: number; // in minutes
}

const STORAGE_KEY = 'study-progress';

const getDefaultProgress = (): StudyProgress => ({
  completedLessons: [],
  completedTopics: [],
  bookmarkedLessons: [],
  studyStreak: 0,
  lastStudyDate: null,
  totalStudyTime: 0,
});

export const useStudyProgress = () => {
  const [progress, setProgress] = useState<StudyProgress>(getDefaultProgress);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      setProgress(parsed);
      
      // Check study streak
      const today = new Date().toDateString();
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      
      if (parsed.lastStudyDate !== today && parsed.lastStudyDate !== yesterday) {
        // Reset streak if more than a day has passed
        setProgress(prev => ({ ...prev, studyStreak: 0 }));
      }
    }
  }, []);

  const saveProgress = useCallback((newProgress: StudyProgress) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
    setProgress(newProgress);
  }, []);

  const markLessonComplete = useCallback((lessonId: string) => {
    const today = new Date().toDateString();
    setProgress(prev => {
      const isNewDay = prev.lastStudyDate !== today;
      const newProgress = {
        ...prev,
        completedLessons: [...new Set([...prev.completedLessons, lessonId])],
        studyStreak: isNewDay ? prev.studyStreak + 1 : prev.studyStreak,
        lastStudyDate: today,
      };
      saveProgress(newProgress);
      return newProgress;
    });
  }, [saveProgress]);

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
      const newProgress = {
        ...prev,
        totalStudyTime: prev.totalStudyTime + minutes,
        lastStudyDate: today,
      };
      saveProgress(newProgress);
      return newProgress;
    });
  }, [saveProgress]);

  const isLessonComplete = useCallback((lessonId: string) => {
    return progress.completedLessons.includes(lessonId);
  }, [progress.completedLessons]);

  const isBookmarked = useCallback((lessonId: string) => {
    return progress.bookmarkedLessons.includes(lessonId);
  }, [progress.bookmarkedLessons]);

  return {
    progress,
    markLessonComplete,
    toggleBookmark,
    addStudyTime,
    isLessonComplete,
    isBookmarked,
  };
};
