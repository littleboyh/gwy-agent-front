
export interface EssayData {
  id: string;
  title: string;
  question: string;
  content: string;
  date: string;
  score?: number;
  questionType?: QuestionType;
}

export enum QuestionType {
  SUMMARY = '归纳概括',
  ANALYSIS = '综合分析',
  SOLUTION = '提出对策',
  ESSAY = '申发论述 (大作文)'
}

// Matches Java: com.hqhe.agent.model.essay.DimensionScore
export interface DimensionScore {
  score: number;
  comment: string;
}

// Matches Java: com.hqhe.agent.model.essay.EssayReviewResult
export interface EssayReviewResult {
  totalScore: number;
  overallComment: string;
  level?: string; // A/B/C/D
  // Key: IDEA(观点主旨), LOGIC(逻辑思维), LANGUAGE(语言表达), STRUCTURE(结构层次)
  dimensionScores: Record<string, DimensionScore>; 
  improvementSuggestions: string[];
  // Key: Title, Value: Description
  advantages: Record<string, string>;
  // Key: Title, Value: Description
  disadvantages: Record<string, string>;
}

// Matches Java: com.hqhe.agent.model.essay.EssayPolishResult
export interface EssayPolishResult {
  originalEssay?: string; // Frontend helper to store original for comparison
  polishedEssay: string;
  
  // Structured strategy: Summary + Bullet Points
  polishStrategy: {
    summary: string;
    keyPoints: string[];
  };

  // Key: Aspect Title, Value: List of specific changes
  polishAspects: Record<string, string[]>;
}

export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  POLISHING = 'POLISHING',
  REVIEW_READY = 'REVIEW_READY',
  POLISH_READY = 'POLISH_READY',
  ERROR = 'ERROR'
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  isPro: boolean;
  examsCount: number;
  avgScore: number;
  daysActive: number;
}

export type ViewState = 'EDITOR' | 'PROFILE' | 'SETTINGS';
