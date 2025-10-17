export interface Course {
  id: string;
  title: string;
  code: string;
  subject: 'math' | 'physics' | 'chemistry';
  description: string;
  notes: string;
  examples: Example[];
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
