import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Zap, BookOpen, Trophy, Clock, Target, TrendingUp, RotateCcw, Edit3, Check, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLearning } from '../context/LearningContext';
import { COURSES } from '../data/courses';
import { LANGUAGE_LIST, LANGUAGES } from '../data/languages';
import { getLessonsByCourse } from '../data/lessons';
import { ACHIEVEMENTS } from '../data/achievements';
import ProgressRing from '../components/ProgressRing';
import ProgressBar from '../components/ProgressBar';
import { formatDuration, formatTimeAgo } from '../lib/storage';
import type { LanguageCode, CEFRLevel } from '../types';

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { totalXP, completedCount, perfectCount, unlockedAchievements, sessions, resetProgress } = useLearning();
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ username: user?.username ?? '', learningLanguage: user?.learningLanguage ?? 'en', targetLevel: user?.targetLevel ?? 'A1' });

  if (!user) return null;

  const totalTimeSec = sessions.reduce((sum, s) => sum + Math.round((s.endedAt - s.startedAt) / 1000), 0);
  const studiedCourses = new Set(sessions.map(s => s.courseId));
  const studiedLangs = new Set(sessions.map(s => COURSES.find(c => c.id === s.courseId)?.language).filter(Boolean) as string[]);

  const saveEdit = () => {
    updateProfile({
      username: editForm.username || user.username,
      learningLanguage: editForm.learningLanguage as LanguageCode,
      targetLevel: editForm.targetLevel as CEFRLevel,
    });
    setEditing(false);
  };

  const handleReset = () => {
    if (confirm('确定要重置所有学习进度吗？此操作不可恢复。')) {
      resetProgress();
      updateProfile({ streak: 0, lastStudyDate: null });
    }
  };

  return (
    <div className="container-app py-8 max-w-4xl">
      {/* 用户信息卡片 */}
      <div className="card overflow-hidden mb-8">
        <div className="h-24 bg-gradient-to-r from-brand-500 to-brand-700" />
        <div className="px-6 pb-6">
          <div className="flex items-end gap-4 -mt-10 mb-4">
            <div className="w-20 h-20 rounded-2xl bg-white border-4 border-white shadow-lg flex items-center justify-center text-4xl">
              {user.avatar}
            </div>
            <div className="flex-1 pb-1">
              {editing ? (
                <input className="input !py-1.5 max-w-[200px]" value={editForm.username} onChange={e => setEditForm(f => ({ ...f, username: e.target.value }))} />
              ) : (
                <h1 className="text-2xl font-bold">{user.username}</h1>
              )}
              <p className="text-sm text-slate-500">{user.email}</p>
            </div>
            <div className="pb-1">
              {editing ? (
                <div className="flex gap-2">
                  <button onClick={saveEdit} className="btn-primary !py-1.5 !px-3"><Check size={16} /></button>
                  <button onClick={() => setEditing(false)} className="btn-secondary !py-1.5 !px-3"><X size={16} /></button>
                </div>
              ) : (
                <button onClick={() => { setEditForm({ username: user.username, learningLanguage: user.learningLanguage, targetLevel: user.targetLevel }); setEditing(true); }} className="btn-secondary !py-1.5">
                  <Edit3 size={14} /> 编辑
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="text-center p-3 bg-orange-50 rounded-xl">
              <Flame size={20} className="mx-auto text-orange-500 mb-1" />
              <div className="text-xl font-bold">{user.streak}</div>
              <div className="text-xs text-slate-500">连续天数</div>
            </div>
            <div className="text-center p-3 bg-amber-50 rounded-xl">
              <Zap size={20} className="mx-auto text-amber-500 mb-1" />
              <div className="text-xl font-bold">{totalXP}</div>
              <div className="text-xs text-slate-500">总经验</div>
            </div>
            <div className="text-center p-3 bg-brand-50 rounded-xl">
              <BookOpen size={20} className="mx-auto text-brand-500 mb-1" />
              <div className="text-xl font-bold">{completedCount}</div>
              <div className="text-xs text-slate-500">完成课程</div>
            </div>
            <div className="text-center p-3 bg-violet-50 rounded-xl">
              <Trophy size={20} className="mx-auto text-violet-500 mb-1" />
              <div className="text-xl font-bold">{unlockedAchievements.length}</div>
              <div className="text-xs text-slate-500">成就数</div>
            </div>
          </div>
        </div>
      </div>

      {/* 学习偏好 */}
      <div className="card p-6 mb-8">
        <h2 className="font-bold text-lg mb-4 flex items-center gap-2"><Target size={20} className="text-brand-500" /> 学习偏好</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <p className="label">学习语言</p>
            {editing ? (
              <div className="grid grid-cols-3 gap-2">
                {LANGUAGE_LIST.map(l => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setEditForm(f => ({ ...f, learningLanguage: l.code }))}
                    className={`card p-2 text-center transition-all ${editForm.learningLanguage === l.code ? 'ring-2 ring-brand-500' : ''}`}
                  >
                    <div className="text-xl">{l.flag}</div>
                    <div className="text-xs">{l.name}</div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-2xl">{LANGUAGES[user.learningLanguage].flag}</span>
                <span className="font-medium">{LANGUAGES[user.learningLanguage].name} ({LANGUAGES[user.learningLanguage].nativeName})</span>
              </div>
            )}
          </div>
          <div>
            <p className="label">目标水平</p>
            {editing ? (
              <div className="flex flex-wrap gap-2">
                {LEVELS.map(lv => (
                  <button
                    key={lv}
                    type="button"
                    onClick={() => setEditForm(f => ({ ...f, targetLevel: lv }))}
                    className={`badge px-3 py-1.5 ${editForm.targetLevel === lv ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-600'}`}
                  >
                    {lv}
                  </button>
                ))}
              </div>
            ) : (
              <span className="badge bg-brand-50 text-brand-600 text-sm px-3 py-1">{user.targetLevel}</span>
            )}
          </div>
        </div>
      </div>

      {/* 各语言学习进度 */}
      <div className="card p-6 mb-8">
        <h2 className="font-bold text-lg mb-4 flex items-center gap-2"><TrendingUp size={20} className="text-emerald-500" /> 语言学习进度</h2>
        <div className="space-y-4">
          {LANGUAGE_LIST.map(l => {
            const langCourses = COURSES.filter(c => c.language === l.code);
            const langLessons = langCourses.flatMap(c => getLessonsByCourse(c.id));
            const langCompleted = langLessons.filter(ls => {
              // 这里需要从 progress 拿，但 ProfilePage 没直接拿 progress
              return sessions.some(s => s.lessonId === ls.id);
            }).length;
            const langSessions = sessions.filter(s => langCourses.some(c => c.id === s.courseId));
            const langTime = langSessions.reduce((sum, s) => sum + Math.round((s.endedAt - s.startedAt) / 1000), 0);
            const isStudied = langSessions.length > 0 || user.learningLanguage === l.code;
            const pct = langLessons.length ? Math.round((langCompleted / langLessons.length) * 100) : 0;
            return (
              <div key={l.code} className={`p-4 rounded-xl border ${isStudied ? 'border-slate-200' : 'border-slate-100 opacity-70'}`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{l.flag}</span>
                    <div>
                      <p className="font-semibold">{l.name}</p>
                      <p className="text-xs text-slate-400">{l.nativeName}</p>
                    </div>
                  </div>
                  <div className="text-right text-xs text-slate-500">
                    <p>{langCompleted} / {langLessons.length} 节</p>
                    <p className="flex items-center gap-1 justify-end"><Clock size={11} /> {langTime > 0 ? formatDuration(langTime) : '未开始'}</p>
                  </div>
                </div>
                <ProgressBar value={pct} color={l.accent} height={6} />
              </div>
            );
          })}
        </div>
      </div>

      {/* 学习记录 */}
      <div className="card p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-lg flex items-center gap-2"><Clock size={20} className="text-slate-500" /> 学习记录</h2>
          <span className="text-sm text-slate-400">总时长 {formatDuration(totalTimeSec)}</span>
        </div>
        {sessions.length === 0 ? (
          <p className="text-center text-slate-400 py-6">还没有学习记录</p>
        ) : (
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {sessions.slice(0, 20).map(s => {
              const course = COURSES.find(c => c.id === s.courseId);
              return (
                <div key={s.id} className="flex items-center justify-between gap-3 p-3 rounded-lg bg-slate-50">
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{course?.emoji} {course?.title}</p>
                    <p className="text-xs text-slate-400">{formatTimeAgo(s.endedAt)} · {formatDuration(Math.round((s.endedAt - s.startedAt) / 1000))} · +{s.xpEarned} XP</p>
                  </div>
                  <ProgressRing value={s.score} size={40} strokeWidth={4}>
                    <span className="text-xs font-bold">{s.score}</span>
                  </ProgressRing>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 操作 */}
      <div className="flex justify-between items-center">
        <Link to="/achievements" className="btn-secondary">
          <Trophy size={16} /> 查看全部成就
        </Link>
        <button onClick={handleReset} className="btn-ghost text-red-500 hover:bg-red-50">
          <RotateCcw size={16} /> 重置进度
        </button>
      </div>
    </div>
  );
}
