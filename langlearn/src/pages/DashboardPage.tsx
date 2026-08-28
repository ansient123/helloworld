import { Link } from 'react-router-dom';
import { Flame, Zap, BookOpen, Trophy, ArrowRight, Sparkles, TrendingUp, Target, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLearning } from '../context/LearningContext';
import { LANGUAGES } from '../data/languages';
import { COURSES } from '../data/courses';
import { getLesson } from '../data/lessons';
import { ACHIEVEMENTS } from '../data/achievements';
import { formatTimeAgo } from '../lib/storage';

export default function DashboardPage() {
  const { user } = useAuth();
  const { totalXP, completedCount, unlockedAchievements, sessions, recommendPath } = useLearning();

  if (!user) return null;
  const lang = LANGUAGES[user.learningLanguage];
  const path = recommendPath();

  // 近 7 天学习时长统计
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dayStr = d.toISOString().slice(0, 10);
    const minutes = sessions
      .filter(s => new Date(s.endedAt).toISOString().slice(0, 10) === dayStr)
      .reduce((sum, s) => sum + Math.round((s.endedAt - s.startedAt) / 60000), 0);
    return { label: d.toLocaleDateString('zh-CN', { weekday: 'short' }), minutes, isToday: i === 6 };
  });
  const maxMin = Math.max(10, ...last7Days.map(d => d.minutes));

  const recentAchievements = ACHIEVEMENTS.filter(a => unlockedAchievements.includes(a.id)).slice(0, 3);
  const recentSessions = sessions.slice(0, 5);

  return (
    <div className="container-app py-8">
      {/* 欢迎区 */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold">
          {user.avatar} {user.username}，继续加油！
        </h1>
        <p className="text-slate-500 mt-1">
          正在学习 <span className="font-medium" style={{ color: lang.accent }}>{lang.flag} {lang.name}</span> · 目标 {user.targetLevel}
        </p>
      </div>

      {/* 数据卡片 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-500">连续学习</span>
            <Flame size={18} className="text-orange-500" />
          </div>
          <div className="text-3xl font-extrabold">{user.streak}<span className="text-base text-slate-400 ml-1">天</span></div>
        </div>
        <div className="card p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-500">总经验值</span>
            <Zap size={18} className="text-amber-500" />
          </div>
          <div className="text-3xl font-extrabold">{totalXP}<span className="text-base text-slate-400 ml-1">XP</span></div>
        </div>
        <div className="card p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-500">完成课程</span>
            <BookOpen size={18} className="text-brand-500" />
          </div>
          <div className="text-3xl font-extrabold">{completedCount}<span className="text-base text-slate-400 ml-1">节</span></div>
        </div>
        <div className="card p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-500">获得成就</span>
            <Trophy size={18} className="text-violet-500" />
          </div>
          <div className="text-3xl font-extrabold">{unlockedAchievements.length}<span className="text-base text-slate-400 ml-1">/{ACHIEVEMENTS.length}</span></div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* 左侧：个性化推荐 + 学习活动图 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 个性化学习路径 */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles size={20} className="text-brand-500" />
                <h2 className="text-lg font-bold">为你推荐的学习路径</h2>
              </div>
              <Link to="/courses" className="text-sm text-brand-600 hover:underline flex items-center gap-1">
                全部课程 <ArrowRight size={14} />
              </Link>
            </div>
            <p className="text-sm text-slate-500 mb-4">基于你的学习语言、目标水平与进度智能生成</p>

            {path.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <Target size={32} className="mx-auto mb-2" />
                <p>当前课程已全部完成，去探索更多语言吧！</p>
                <Link to="/courses" className="btn-primary mt-3 inline-flex">浏览课程</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {path.map((step, i) => {
                  const lesson = getLesson(step.lessonId);
                  const course = COURSES.find(c => c.id === step.courseId);
                  if (!lesson || !course) return null;
                  const moduleColors: Record<string, string> = { vocabulary: '#3b82f6', grammar: '#8b5cf6', speaking: '#10b981', listening: '#f59e0b' };
                  const moduleLabels: Record<string, string> = { vocabulary: '单词', grammar: '语法', speaking: '口语', listening: '听力' };
                  return (
                    <Link
                      key={step.lessonId}
                      to={`/lesson/${step.lessonId}`}
                      className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-brand-300 hover:shadow-sm transition-all group"
                    >
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold shrink-0" style={{ backgroundColor: moduleColors[lesson.type] }}>
                        {i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-xs text-slate-400">{course.emoji} {course.level}</span>
                          <span className="badge" style={{ backgroundColor: moduleColors[lesson.type] + '20', color: moduleColors[lesson.type] }}>
                            {moduleLabels[lesson.type]}
                          </span>
                        </div>
                        <p className="font-semibold truncate">{lesson.title}</p>
                        <p className="text-xs text-slate-400">{step.reason}</p>
                      </div>
                      <ArrowRight size={18} className="text-slate-300 group-hover:text-brand-500 transition-colors" />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* 学习活动图 */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={20} className="text-emerald-500" />
              <h2 className="text-lg font-bold">近 7 天学习时长</h2>
            </div>
            <div className="flex items-end justify-between gap-2 h-40">
              {last7Days.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex items-end justify-center" style={{ height: '120px' }}>
                    <div
                      className={`w-full max-w-[40px] rounded-t-lg transition-all ${d.isToday ? 'bg-brand-500' : 'bg-brand-200'}`}
                      style={{ height: `${Math.max(4, (d.minutes / maxMin) * 100)}%` }}
                      title={`${d.minutes} 分钟`}
                    />
                  </div>
                  <span className={`text-xs ${d.isToday ? 'text-brand-600 font-semibold' : 'text-slate-400'}`}>{d.label}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-3 text-center">
              本周累计学习 {last7Days.reduce((s, d) => s + d.minutes, 0)} 分钟
            </p>
          </div>
        </div>

        {/* 右侧：成就 + 最近学习 */}
        <div className="space-y-6">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Trophy size={20} className="text-violet-500" />
                <h2 className="text-lg font-bold">最新成就</h2>
              </div>
              <Link to="/achievements" className="text-sm text-brand-600 hover:underline">全部</Link>
            </div>
            {recentAchievements.length === 0 ? (
              <div className="text-center py-6 text-slate-400 text-sm">
                <Trophy size={28} className="mx-auto mb-2" />
                <p>完成第一节课解锁成就</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentAchievements.map(a => (
                  <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl bg-violet-50">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: a.color }}>
                      <Trophy size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{a.title}</p>
                      <p className="text-xs text-slate-500">{a.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock size={20} className="text-slate-500" />
              <h2 className="text-lg font-bold">最近学习</h2>
            </div>
            {recentSessions.length === 0 ? (
              <div className="text-center py-6 text-slate-400 text-sm">
                <BookOpen size={28} className="mx-auto mb-2" />
                <p>还没有学习记录</p>
                <p className="mt-1">从推荐路径开始吧</p>
              </div>
            ) : (
              <div className="space-y-2">
                {recentSessions.map(s => {
                  const lesson = getLesson(s.lessonId);
                  const course = COURSES.find(c => c.id === s.courseId);
                  if (!lesson) return null;
                  return (
                    <Link key={s.id} to={`/lesson/${s.lessonId}`} className="flex items-center justify-between gap-3 p-2.5 rounded-lg hover:bg-slate-50 transition-colors">
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{lesson.title}</p>
                        <p className="text-xs text-slate-400">{course?.emoji} {formatTimeAgo(s.endedAt)}</p>
                      </div>
                      <span className={`badge shrink-0 ${s.score >= 80 ? 'bg-green-50 text-green-600' : s.score >= 60 ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-500'}`}>
                        {s.score} 分
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
