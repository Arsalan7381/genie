export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  preferences: {
    language: string;
    subjects: string[];
    fontSize: 'small' | 'medium' | 'large';
    highContrast: boolean;
  };
}

export interface StudyMaterial {
  id: string;
  title: string;
  type: 'document' | 'pdf' | 'image';
  uploadDate: string;
  progress: number;
  language: string;
  extractedText?: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  difficulty: number;
  lastReviewed?: string;
  nextReview: string;
  materialId: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  sourceReference: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sources?: string[];
}