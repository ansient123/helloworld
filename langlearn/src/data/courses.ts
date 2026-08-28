import type { Course } from '../types';

export const COURSES: Course[] = [
  // 英语
  { id: 'en-a1', language: 'en', level: 'A1', title: '英语入门 · 零基础起步', description: '掌握基础问候、自我介绍、数字与日常高频词汇，迈出英语第一步。', totalLessons: 4, estimatedHours: 6, color: '#3b82f6', emoji: '🌱' },
  { id: 'en-a2', language: 'en', level: 'A2', title: '英语初级 · 日常交流', description: '学习购物、旅行、家庭等场景表达，能进行简单日常对话。', totalLessons: 4, estimatedHours: 8, color: '#2563eb', emoji: '🌿' },
  { id: 'en-b1', language: 'en', level: 'B1', title: '英语中级 · 流利表达', description: '讨论观点、描述经历、表达情感，掌握常用时态与从句。', totalLessons: 4, estimatedHours: 10, color: '#1d4ed8', emoji: '🌳' },
  // 日语
  { id: 'ja-a1', language: 'ja', level: 'A1', title: '日语入门 · 五十音与基础', description: '掌握平假名、片假名及基础寒暄语，开启日语学习之旅。', totalLessons: 4, estimatedHours: 7, color: '#ef4444', emoji: '🌸' },
  { id: 'ja-a2', language: 'ja', level: 'A2', title: '日语初级 · 日常生活', description: '学习餐厅、交通、购物场景表达，掌握ます形与基本句型。', totalLessons: 4, estimatedHours: 9, color: '#dc2626', emoji: '🎌' },
  { id: 'ja-b1', language: 'ja', level: 'B1', title: '日语中级 · 敬语与表达', description: '学习敬语体系、复合句与 N3 级语法，表达更自然。', totalLessons: 4, estimatedHours: 11, color: '#b91c1c', emoji: '🏯' },
  // 韩语
  { id: 'ko-a1', language: 'ko', level: 'A1', title: '韩语入门 · 字母与基础', description: '掌握韩文字母 Hangul 及基础问候，迈出韩语第一步。', totalLessons: 4, estimatedHours: 6, color: '#6366f1', emoji: '🍀' },
  { id: 'ko-a2', language: 'ko', level: 'A2', title: '韩语初级 · 日常会话', description: '学习点餐、问路、购物场景，掌握基本时态与终结词尾。', totalLessons: 4, estimatedHours: 8, color: '#4f46e5', emoji: '🎨' },
  { id: 'ko-b1', language: 'ko', level: 'B1', title: '韩语中级 · 表达与连结', description: '学习间接引语、连接词尾，能流畅表达观点与情感。', totalLessons: 4, estimatedHours: 10, color: '#4338ca', emoji: '🎭' },
];

export function getCourse(id: string): Course | undefined {
  return COURSES.find(c => c.id === id);
}

export function getCoursesByLanguage(lang: string): Course[] {
  return COURSES.filter(c => c.language === lang);
}
