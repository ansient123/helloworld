import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '../types';
import { storage, simpleHash, uid, todayStr } from '../lib/storage';
import { COURSES } from '../data/courses';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  register: (email: string, username: string, password: string, learningLanguage: User['learningLanguage'], targetLevel: User['targetLevel']) => Promise<{ ok: boolean; error?: string }>;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (patch: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

interface StoredUser extends User {}

function loadUsers(): StoredUser[] {
  return storage.get<StoredUser[]>('users', []);
}
function saveUsers(users: StoredUser[]) {
  storage.set('users', users);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sessionId = storage.get<string | null>('session', null);
    if (sessionId) {
      const users = loadUsers();
      const found = users.find(u => u.id === sessionId);
      if (found) setUser(found);
    }
    setLoading(false);
  }, []);

  const register: AuthContextValue['register'] = async (email, username, password, learningLanguage, targetLevel) => {
    await new Promise(r => setTimeout(r, 300));
    const users = loadUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: '该邮箱已被注册' };
    }
    if (users.some(u => u.username === username)) {
      return { ok: false, error: '用户名已被占用' };
    }
    const avatars = ['🦊', '🐰', '🦉', '🐱', '🐼', '🦁', '🐯', '🐨', '🐸', '🐵'];
    const newUser: User = {
      id: uid('u_'),
      email,
      username,
      passwordHash: simpleHash(password),
      avatar: avatars[Math.floor(Math.random() * avatars.length)],
      createdAt: Date.now(),
      learningLanguage,
      targetLevel,
      streak: 0,
      lastStudyDate: null,
    };
    users.push(newUser);
    saveUsers(users);
    storage.set('session', newUser.id);
    setUser(newUser);
    return { ok: true };
  };

  const login: AuthContextValue['login'] = async (email, password) => {
    await new Promise(r => setTimeout(r, 300));
    const users = loadUsers();
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found) return { ok: false, error: '用户不存在' };
    if (found.passwordHash !== simpleHash(password)) return { ok: false, error: '密码错误' };
    storage.set('session', found.id);
    setUser(found);
    return { ok: true };
  };

  const logout = () => {
    storage.remove('session');
    setUser(null);
  };

  const updateProfile = (patch: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...patch };
    const users = loadUsers().map(u => (u.id === user.id ? updated : u));
    saveUsers(users);
    setUser(updated);
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

// 静态工具：根据 user.id 读取进度相关数据（在 LearningContext 之外也能用）
export function getProgressForUser(userId: string) {
  return storage.get<Record<string, any>>(`progress:${userId}`, {});
}

// 检查并更新连续学习天数（在学习开始时调用）
export function touchStreak(user: User): User {
  const today = todayStr();
  if (user.lastStudyDate === today) return user;
  let newStreak = 1;
  if (user.lastStudyDate) {
    const last = new Date(user.lastStudyDate);
    const diffDays = Math.floor((Date.now() - last.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) newStreak = user.streak + 1;
    else if (diffDays > 1) newStreak = 1; // 断签
  }
  return { ...user, streak: newStreak, lastStudyDate: today };
}

export function getCourseProgressPct(userId: string, courseId: string): number {
  const course = COURSES.find(c => c.id === courseId);
  if (!course) return 0;
  const progress = storage.get<Record<string, any>>(`progress:${userId}`, {});
  const lessons = Object.values(progress).filter(
    (p: any) => p.courseId === courseId && p.status === 'completed'
  );
  return course.totalLessons ? Math.round((lessons.length / course.totalLessons) * 100) : 0;
}
