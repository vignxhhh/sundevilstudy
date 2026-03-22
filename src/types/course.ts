export interface VisualExample {
  title: string;
  mainFormula?: string;
  formulaBoxes?: {
    formula: string;
    description?: string;
    highlight?: boolean;
  }[];
  annotations?: {
    text: string;
    position?: 'left' | 'right' | 'top' | 'bottom';
    arrow?: boolean;
  }[];
  explanation?: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  hint?: string;
}

export interface VideoContent {
  url?: string;
  embedType?: 'youtube' | 'vimeo' | 'local';
  thumbnail?: string;
  description?: string;
}

export interface PracticeQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  topic?: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'lesson' | 'example' | 'practice';
  content: string;
  keyPoints?: string[];
  tips?: string[];
  visualExamples?: VisualExample[];
  flashcards?: Flashcard[];
  video?: VideoContent;
  practiceQuestions?: PracticeQuestion[];
}

export interface Topic {
  id: string;
  number: string;
  title: string;
  lessons: Lesson[];
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  duration: string;
  topics: Topic[];
}

export interface PracticeTest {
  id: string;
  title: string;
  courseId: string;
  duration: string;
  questions: PracticeQuestion[];
  passingScore: number;
}

export interface Course {
  id: string;
  title: string;
  code: string;
  subject: 'math' | 'physics' | 'chemistry' | 'biology' | 'cse' | 'mae' | 'iee' | 'eee' | 'cee' | 'bme' | 'mse';
  description: string;
  chapters: Chapter[];
  practiceTests?: PracticeTest[];
}

export interface Subject {
  id: string;
  name: string;
  color: string;
  icon: string;
  description: string;
}
