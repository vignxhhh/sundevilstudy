export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'lesson' | 'example' | 'practice';
  content: string;
  keyPoints?: string[];
  tips?: string[];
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

export interface Example {
  id: string;
  title: string;
  content: string;
}

export interface Subject {
  id: string;
  name: string;
  color: string;
  icon: string;
  description: string;
}
