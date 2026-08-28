// Core domain types for the language learning platform

export type LanguageCode = 'en' | 'ja' | 'ko';
export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type ModuleType = 'vocabulary' | 'grammar' | 'speaking' | 'listening';

export interface Language {
  code: LanguageCode;
  name: string;        // 中文展示名
  nativeName: string;  // 该语言的自称
  flag: string;        // emoji 旗帜
  accent: string;      // 主题色
}

export interface VocabularyItem {
  id: string;
  word: string;        // 目标语言单词
  pronunciation: string; // 音标/罗马音
  translation: string; // 中文释义
  example: string;     // 例句（目标语言）
  exampleTranslation: string; // 例句中文
  partOfSpeech?: string;
}

export interface GrammarItem {
  id: string;
  title: string;
  pattern: string;     // 语法句型
  explanation: string; // 中文讲解
  examples: { sentence: string; translation: string }[];
}

export interface SpeakingItem {
  id: string;
  text: string;        // 跟读文本
  translation: string;
  difficulty: 1 | 2 | 3;
}

export interface ListeningItem {
  id: string;
  transcript: string;  // 听力原文
  translation: string;
  question: string;    // 理解问题
  options: string[];
  answer: number;      // 正确选项索引
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  type: ModuleType;
  // 不同类型的练习内容
  vocabulary?: VocabularyItem[];
  grammar?: GrammarItem[];
  speaking?: SpeakingItem[];
  listening?: ListeningItem[];
  xpReward: number;
}

export interface Course {
  id: string;
  language: LanguageCode;
  level: CEFRLevel;
  title: string;
  description: string;
  totalLessons: number;
  estimatedHours: number;
  color: string;
  emoji: string;
}

export interface User {
  id: string;
  email: string;
  username: string;
  passwordHash: string; // 简单 hash（仅 demo 用途）
  avatar: string;
  createdAt: number;
  learningLanguage: LanguageCode;
  targetLevel: CEFRLevel;
  streak: number;
  lastStudyDate: string | null; // YYYY-MM-DD
}

export interface LessonProgress {
  lessonId: string;
  courseId: string;
  status: 'not-started' | 'in-progress' | 'completed';
  score: number;          // 0-100
  bestScore: number;
  attempts: number;
  completedAt: number | null;
  lastStudiedAt: number | null;
  timeSpentSec: number;
}

export interface StudySession {
  id: string;
  userId: string;
  lessonId: string;
  courseId: string;
  moduleType: ModuleType;
  startedAt: number;
  endedAt: number;
  score: number;
  xpEarned: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;         // lucide icon name
  threshold: number;
  metric: 'lessons' | 'xp' | 'streak' | 'perfect' | 'languages';
  color: string;
}

export interface CommunityPost {
  id: string;
  userId: string;
  username: string;
  avatar: string;
  language: LanguageCode;
  title: string;
  content: string;
  createdAt: number;
  likes: number;
  likedBy: string[];
  comments: { id: string; userId: string; username: string; avatar: string; content: string; createdAt: number }[];
  tags: string[];
}

export interface LearningPathStep {
  courseId: string;
  lessonId: string;
  reason: string;
  priority: number;
}
