import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { LessonProgress, StudySession, ModuleType, LearningPathStep } from '../types';
import { storage, uid } from '../lib/storage';
import { useAuth, touchStreak } from './AuthContext';
import { LESSONS, getLesson } from '../data/lessons';
import { COURSES } from '../data/courses';
import { ACHIEVEMENTS } from '../data/achievements';

interface LearningContextValue {
  progress: Record<string, LessonProgress>; // lessonId -> progress
  sessions: StudySession[];
  unlockedAchievements: string[];
  totalXP: number;
  completedCount: number;
  perfectCount: number;
  // actions
  recordSession: (lessonId: string, moduleType: ModuleType, score: number, timeSpentSec: number) => void;
  resetProgress: () => void;
  getLessonProgress: (lessonId: string) => LessonProgress | undefined;
  recommendPath: () => LearningPathStep[];
}

const LearningContext = createContext<LearningContextValue | null>(null);

export function LearningProvider({ children }: { children: ReactNode }) {
  const { user, updateProfile } = useAuth();
  const userId = user?.id ?? 'guest';

  const [progress, setProgress] = useState<Record<string, LessonProgress>>({});
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [unlockedAchievements, setUnlockedAchievements] = useState<string[]>([]);

  // load on user change
  useEffect(() => {
    if (!user) {
      setProgress({});
      setSessions([]);
      setUnlockedAchievements([]);
      return;
    }
    setProgress(storage.get<Record<string, LessonProgress>>(`progress:${user.id}`, {}));
    setSessions(storage.get<StudySession[]>(`sessions:${user.id}`, []));
    setUnlockedAchievements(storage.get<string[]>(`achievements:${user.id}`, []));
  }, [userId]);

  function persist(nextProgress: Record<string, LessonProgress>, nextSessions: StudySession[]) {
    if (!user) return;
    storage.set(`progress:${user.id}`, nextProgress);
    storage.set(`sessions:${user.id}`, nextSessions);
    setProgress(nextProgress);
    setSessions(nextSessions);
  }

  function checkAchievements(
    lessons: number,
    xp: number,
    streak: number,
    perfect: number,
    languages: number,
    prevUnlocked: string[]
  ): string[] {
    const metrics = { lessons, xp, streak, perfect, languages };
    const newly: string[] = [];
    for (const a of ACHIEVEMENTS) {
      if (prevUnlocked.includes(a.id)) continue;
      if ((metrics[a.metric] ?? 0) >= a.threshold) newly.push(a.id);
    }
    if (newly.length) {
      const all = [...prevUnlocked, ...newly];
      storage.set(`achievements:${user!.id}`, all);
      setUnlockedAchievements(all);
    }
    return newly;
  }

  const recordSession: LearningContextValue['recordSession'] = (lessonId, moduleType, score, timeSpentSec) => {
    if (!user) return;
    const lesson = getLesson(lessonId);
    if (!lesson) return;

    const xpEarned = Math.round((score / 100) * lesson.xpReward);
    const session: StudySession = {
      id: uid('s_'),
      userId: user.id,
      lessonId,
      courseId: lesson.courseId,
      moduleType,
      startedAt: Date.now() - timeSpentSec * 1000,
      endedAt: Date.now(),
      score,
      xpEarned,
    };

    const prev = progress[lessonId];
    const updated: LessonProgress = {
      lessonId,
      courseId: lesson.courseId,
      status: 'completed',
      score,
      bestScore: prev ? Math.max(prev.bestScore, score) : score,
      attempts: (prev?.attempts ?? 0) + 1,
      completedAt: prev?.completedAt ?? Date.now(),
      lastStudiedAt: Date.now(),
      timeSpentSec: (prev?.timeSpentSec ?? 0) + timeSpentSec,
    };
    const nextProgress = { ...progress, [lessonId]: updated };
    const nextSessions = [session, ...sessions].slice(0, 200);
    persist(nextProgress, nextSessions);

    // streak & achievements
    const touchedUser = touchStreak(user);
    updateProfile({ streak: touchedUser.streak, lastStudyDate: touchedUser.lastStudyDate });

    const completedCount = Object.values(nextProgress).filter(p => p.status === 'completed').length;
    const totalXP = nextSessions.reduce((sum, s) => sum + s.xpEarned, 0);
    const perfectCount = Object.values(nextProgress).filter(p => p.bestScore >= 100).length;
    const langs = new Set(
      Object.values(nextProgress).map(p => {
        const c = COURSES.find(co => co.id === p.courseId);
        return c?.language;
      }).filter(Boolean)
    ).size;

    checkAchievements(completedCount, totalXP, touchedUser.streak, perfectCount, langs, unlockedAchievements);
  };

  const resetProgress = () => {
    if (!user) return;
    storage.remove(`progress:${user.id}`);
    storage.remove(`sessions:${user.id}`);
    storage.remove(`achievements:${user.id}`);
    setProgress({});
    setSessions([]);
    setUnlockedAchievements([]);
  };

  const getLessonProgress = (lessonId: string) => progress[lessonId];

  const totalXP = useMemo(() => sessions.reduce((sum, s) => sum + s.xpEarned, 0), [sessions]);
  const completedCount = useMemo(() => Object.values(progress).filter(p => p.status === 'completed').length, [progress]);
  const perfectCount = useMemo(() => Object.values(progress).filter(p => p.bestScore >= 100).length, [progress]);

  // 个性化学习路径推荐引擎
  const recommendPath = useMemo<() => LearningPathStep[]>(() => () => {
    if (!user) return [];
    const lang = user.learningLanguage;
    const target = user.targetLevel;
    const steps: LearningPathStep[] = [];

    // 1) 优先推荐用户目标语言、目标级别且未完成的课程
    const langCourses = COURSES.filter(c => c.language === lang).sort((a, b) => {
      const order = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
      return order.indexOf(a.level) - order.indexOf(b.level);
    });

    for (const course of langCourses) {
      const courseLessons = LESSONS.filter(l => l.courseId === course.id).sort((a, b) => a.order - b.order);
      for (const lesson of courseLessons) {
        const p = progress[lesson.id];
        if (!p || p.status !== 'completed' || p.bestScore < 80) {
          // 推荐未完成或得分低于 80 需要复习
          let reason = '继续你的学习进度';
          if (!p) reason = '新课推荐：开启你的语言之旅';
          else if (p.bestScore < 80) reason = `复习巩固：上次得分 ${p.bestScore}，再练一次`;
          else reason = '完成本课以巩固掌握';
          steps.push({
            courseId: course.id,
            lessonId: lesson.id,
            reason,
            priority: course.level === target ? 10 : 5,
          });
        }
      }
      if (steps.length) break; // 一次只推一个课程的内容
    }

    // 2) 如果当前语言已基本完成，推荐探索其他语言
    if (steps.length < 2) {
      const studiedLangs = new Set(
        Object.values(progress).map(p => COURSES.find(c => c.id === p.courseId)?.language).filter(Boolean) as string[]
      );
      const otherLangs: string[] = ['en', 'ja', 'ko'].filter(l => l !== lang && !studiedLangs.has(l));
      if (otherLangs.length) {
        const exploreCourse = COURSES.find(c => c.language === otherLangs[0] && c.level === 'A1');
        const exploreLesson = LESSONS.find(l => l.courseId === exploreCourse?.id && l.order === 1);
        if (exploreLesson && exploreCourse) {
          steps.push({
            courseId: exploreCourse.id,
            lessonId: exploreLesson.id,
            reason: '拓展视野：尝试一门新语言',
            priority: 2,
          });
        }
      }
    }

    return steps.sort((a, b) => b.priority - a.priority).slice(0, 4);
  }, [user, progress]);

  const value: LearningContextValue = {
    progress,
    sessions,
    unlockedAchievements,
    totalXP,
    completedCount,
    perfectCount,
    recordSession,
    resetProgress,
    getLessonProgress,
    recommendPath,
  };

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
}

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) throw new Error('useLearning must be used within LearningProvider');
  return ctx;
}
