import { useState, useEffect, useCallback } from 'react';

interface SessionData {
  courseId: string;
  lessonIndex: number;
  scrollPosition: number;
  mode: 'video' | 'notes' | 'flashcards' | 'practice';
  lastVisited: number;
  completedLessons: string[];
}

interface CourseProgress {
  courseId: string;
  lastLessonIndex: number;
  lastMode: 'video' | 'notes' | 'flashcards' | 'practice';
  completedLessons: string[];
  lastVisited: number;
}

const STORAGE_KEY = 'sundevil_study_sessions';
const PROGRESS_KEY = 'sundevil_course_progress';

export const useSessionPersistence = (courseId: string) => {
  const [sessionData, setSessionData] = useState<SessionData | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load session on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const sessions: Record<string, SessionData> = JSON.parse(stored);
        if (sessions[courseId]) {
          setSessionData(sessions[courseId]);
        }
      } catch (e) {
        console.error('Failed to load session:', e);
      }
    }
    setIsLoaded(true);
  }, [courseId]);

  const saveSession = useCallback((data: Partial<SessionData>) => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const sessions: Record<string, SessionData> = stored ? JSON.parse(stored) : {};
    
    const updatedSession: SessionData = {
      ...sessions[courseId],
      ...data,
      courseId,
      lastVisited: Date.now()
    } as SessionData;
    
    sessions[courseId] = updatedSession;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    setSessionData(updatedSession);
  }, [courseId]);

  const clearSession = useCallback(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const sessions: Record<string, SessionData> = JSON.parse(stored);
      delete sessions[courseId];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    }
    setSessionData(null);
  }, [courseId]);

  return {
    sessionData,
    saveSession,
    clearSession,
    isLoaded
  };
};

export const useCourseProgress = () => {
  const [recentCourses, setRecentCourses] = useState<CourseProgress[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(PROGRESS_KEY);
    if (stored) {
      try {
        const progress: CourseProgress[] = JSON.parse(stored);
        // Sort by most recent
        progress.sort((a, b) => b.lastVisited - a.lastVisited);
        setRecentCourses(progress.slice(0, 5)); // Keep top 5
      } catch (e) {
        console.error('Failed to load progress:', e);
      }
    }
  }, []);

  const updateProgress = useCallback((courseId: string, data: Partial<CourseProgress>) => {
    const stored = localStorage.getItem(PROGRESS_KEY);
    let progress: CourseProgress[] = stored ? JSON.parse(stored) : [];
    
    const existingIndex = progress.findIndex(p => p.courseId === courseId);
    const updatedProgress: CourseProgress = {
      courseId,
      lastLessonIndex: data.lastLessonIndex ?? 0,
      lastMode: data.lastMode ?? 'video',
      completedLessons: data.completedLessons ?? [],
      lastVisited: Date.now()
    };
    
    if (existingIndex >= 0) {
      progress[existingIndex] = { ...progress[existingIndex], ...updatedProgress };
    } else {
      progress.push(updatedProgress);
    }
    
    // Keep only recent 10
    progress.sort((a, b) => b.lastVisited - a.lastVisited);
    progress = progress.slice(0, 10);
    
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    setRecentCourses(progress.slice(0, 5));
  }, []);

  const getCourseProgress = useCallback((courseId: string): CourseProgress | null => {
    const stored = localStorage.getItem(PROGRESS_KEY);
    if (stored) {
      const progress: CourseProgress[] = JSON.parse(stored);
      return progress.find(p => p.courseId === courseId) || null;
    }
    return null;
  }, []);

  return {
    recentCourses,
    updateProgress,
    getCourseProgress
  };
};

export const useScrollPosition = (key: string) => {
  const saveScrollPosition = useCallback((position: number) => {
    sessionStorage.setItem(`scroll_${key}`, position.toString());
  }, [key]);

  const getScrollPosition = useCallback((): number => {
    const stored = sessionStorage.getItem(`scroll_${key}`);
    return stored ? parseInt(stored, 10) : 0;
  }, [key]);

  const restoreScrollPosition = useCallback(() => {
    const position = getScrollPosition();
    if (position > 0) {
      setTimeout(() => {
        window.scrollTo({ top: position, behavior: 'smooth' });
      }, 100);
    }
  }, [getScrollPosition]);

  return {
    saveScrollPosition,
    getScrollPosition,
    restoreScrollPosition
  };
};

