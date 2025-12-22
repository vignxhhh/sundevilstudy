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

export interface Course {
  id: string;
  title: string;
  code: string;
  subject: 'math' | 'physics' | 'chemistry' | 'biology' | 'cse';
  description: string;
  chapters: Chapter[];
}

export interface Subject {
  id: string;
  name: string;
  color: string;
  icon: string;
  description: string;
}
