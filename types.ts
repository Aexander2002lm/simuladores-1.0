import { LucideIcon } from 'lucide-react';

export interface Option {
  key: string;
  text: string;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
  correctAnswer: string;
  feedback: string;
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: any; // LucideIcon type
  color: string;
  questions: Question[];
}

export type QuizState = 'menu' | 'welcome' | 'playing' | 'results';

export interface UserAnswers {
  [questionId: number]: string;
}