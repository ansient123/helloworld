import type { Achievement } from '../types';

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-lesson', title: '初次启程', description: '完成第一节课', icon: 'Sparkles', threshold: 1, metric: 'lessons', color: '#3b82f6' },
  { id: 'lessons-5', title: '勤奋学者', description: '完成 5 节课程', icon: 'BookOpen', threshold: 5, metric: 'lessons', color: '#6366f1' },
  { id: 'lessons-15', title: '学习达人', description: '完成 15 节课程', icon: 'GraduationCap', threshold: 15, metric: 'lessons', color: '#8b5cf6' },
  { id: 'xp-100', title: '初露锋芒', description: '获得 100 经验值', icon: 'Star', threshold: 100, metric: 'xp', color: '#f59e0b' },
  { id: 'xp-500', title: '经验丰富', description: '获得 500 经验值', icon: 'Zap', threshold: 500, metric: 'xp', color: '#f97316' },
  { id: 'streak-3', title: '坚持三日', description: '连续学习 3 天', icon: 'Flame', threshold: 3, metric: 'streak', color: '#ef4444' },
  { id: 'streak-7', title: '一周不间断', description: '连续学习 7 天', icon: 'Trophy', threshold: 7, metric: 'streak', color: '#dc2626' },
  { id: 'perfect-1', title: '完美一击', description: '获得一次满分', icon: 'Target', threshold: 1, metric: 'perfect', color: '#10b981' },
  { id: 'perfect-5', title: '满分大师', description: '获得 5 次满分', icon: 'Award', threshold: 5, metric: 'perfect', color: '#059669' },
  { id: 'languages-2', title: '多语种探索者', description: '学习 2 种以上语言', icon: 'Globe', threshold: 2, metric: 'languages', color: '#0ea5e9' },
];
