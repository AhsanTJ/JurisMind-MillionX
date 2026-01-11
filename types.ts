
export enum Language {
  ENGLISH = 'en',
  BANGLA = 'bn'
}

export enum AppTab {
  CHAT = 'chat',
  ANALYZE = 'analyze',
  EDITOR = 'editor',
  HISTORY = 'history'
}

export enum UserMode {
  CITIZEN = 'citizen',
  LAWYER = 'lawyer',
  STUDENT = 'student'
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  mode?: UserMode;
  metadata?: {
    isImage?: boolean;
    imageUrl?: string;
    isAnalysis?: boolean;
    reasoningStep?: string;
  };
}

export interface AnalysisResult {
  summary: string;
  keyPoints: string[];
  legalFramework: string;
  recommendations: string[];
}
