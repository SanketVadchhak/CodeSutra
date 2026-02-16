
import { LucideIcon } from 'lucide-react';

export interface Vibe {
  id: string;
  emoji: string;
  icon?: LucideIcon;
  label: string;
  promptContext: string;
  color: string;
  textColor: string;
  glowHex: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  language: string;
  starterCode: string;
  testCases: string[];
  hints: string[];
  timestamp: number;
  completedAt?: string;
  userCode?: string;
  rating?: number;
  feedback?: string;
  type?: 'standard' | 'interview' | 'arena' | 'job-interview';
  constraints?: string[]; // For interview mode
  timeLimit?: number; // In minutes
}

export interface Badge {
  id: string;
  label: string;
  icon: string;
  description: string;
  unlockedAt?: number;
}

export interface SkillNode {
  id: string;
  label: string;
  description: string;
  icon: string;
  status: 'locked' | 'unlocked' | 'mastered';
  requiredLevel: number;
  category: string;
}

export interface WeaknessProfile {
  logicErrors: number;
  edgeCases: number;
  performance: number;
  readability: number;
  testing: number;
}

export interface UserStats {
  streak: number;
  streakRisk: 'low' | 'medium' | 'high' | 'critical';
  graceTokens: number;
  totalCompleted: number;
  xp: number;
  level: number;
  skillIndex: number; // 0-100 hidden rating
  lastCompletedDate: string | null;
  history: Project[];
  badges: Badge[];
  unlockedSkills: string[]; // IDs of mastered nodes
  weaknessProfile: WeaknessProfile;
}

export interface UserProfile {
  username: string;
  email: string;
  techStack: string[];
  hiddenTechStack: string[]; // For strikethrough/disabled languages
  avatar: string; // Emoji or Icon identifier
  isAuthenticated: boolean;
}

export interface CodeReview {
  rating: number;
  feedback: string;
  tips: string[];
  improvedCode: string;
  weaknessDetected?: keyof WeaknessProfile;
}

export interface LearningPath {
  strengths: string[];
  weaknesses: string[];
  recommendedTopics: string[];
  newTechSuggestion: string;
  rationale: string;
}

export interface WeeklyInsight {
  weekSummary: string;
  topStrength: string;
  primaryWeakness: string;
  focusVibeRecommendation: string;
  actionPlan: string[]; // 3 steps
}

export interface GeminiProjectResponse {
  title: string;
  description: string;
  difficulty: string;
  starterCode: string;
  testCases: string[];
  hints: string[];
  constraints?: string[];
}

export interface GeminiReviewResponse {
  rating: number;
  feedback: string;
  tips: string[];
  improvedCode: string;
  primaryWeakness?: string; // For weakness detector
}

export interface GeminiLearningResponse {
  strengths: string[];
  weaknesses: string[];
  recommendedTopics: string[];
  newTechSuggestion: string;
  rationale: string;
}
