import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock, Star, CheckCircle2, Play, Lock, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLearning } from '../context/LearningContext';
import { COURSES } from '../data/courses';
import { LANGUAGE_LIST } from '../data/languages';
import { getLessonsByCourse } from '../data/lessons';
import ProgressBar from '../components/ProgressBar';
import type { ModuleType } from '../types';

const MODULE_META: Record<ModuleType, { label: string; color: string; icon: string }> = {
  vocabulary: { label: '单词记忆', color: '#3b82f6', icon: '🔤' },
  grammar: { label: '语法练习', color: '#8b5cf6', icon: '📖' },
  speaking: { label: '口语跟读', color: '#10b981', icon: '🗣️' },
  listening: { label: '听力训练', color: '#f59e0b', icon: '🎧' },
};

export default function CourseDetailPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { progress } = useLearning();
  const course = COURSES.find(c => c.id === courseId);

  if (!course || !user) {
    return (
      <div className="container-app py-16 text-center">
        <p className="text-slate-500">课程不存在</p>
        <Link to="/courses" className="btn-secondary mt-4">返回课程列表</Link>
      </div>
    );
  }

  const lessons = getLessonsByCourse(course.id);
  const completedLessons = lessons.filter(l => progress[l.id]?.status === 'completed').length;
  const pct = Math.round((completedLessons / course.totalLessons) * 100);
  const lang = LANGUAGE_LIST.find(l => l.code === course.language)!;
  const totalXP = lessons.reduce((sum, l) => sum + l.xpReward, 0);

  // 顺序解锁：第一课默认解锁，后续需要前一课完成
  const isUnlocked = (order: number) => {
    if (order === 1) return true;
    const prev = lessons.find(l => l.order === order - 1);
    return prev ? progress[prev.id]?.status === 'completed' : true;
  };

  return (
    <div>
      {/* 课程头部 */}
      <div className="relative overflow-hidden" style={{ background: `linear-gradient(135deg, ${course.color}, ${course.color}cc)` }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="container-app py-10 relative">
          <button onClick={() => navigate('/courses')} className="text-white/80 hover:text-white flex items-center gap-1 mb-4 text-sm">
            <ArrowLeft size={16} /> 全部课程
          </button>
          <div className="flex flex-col sm:flex-row sm:items-end gap-6">
            <div className="text-6xl">{course.emoji}</div>
            <div className="flex-1 text-white">
              <div className="flex items-center gap-2 mb-2">
                <span className="badge bg-white/20 backdrop-blur">{lang.flag} {lang.name}</span>
                <span className="badge bg-white/20 backdrop-blur">{course.level}</span>
              </div>
              <h1 className="text-3xl font-extrabold mb-2">{course.title}</h1>
              <p className="text-white/80 max-w-2xl">{course.description}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-5 mt-6 text-white/90 text-sm">
            <span className="flex items-center gap-1.5"><BookOpen size={16} /> {course.totalLessons} 节课</span>
            <span className="flex items-center gap-1.5"><Clock size={16} /> 约 {course.estimatedHours} 小时</span>
            <span className="flex items-center gap-1.5"><Star size={16} /> {totalXP} XP 可获得</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={16} /> 已完成 {completedLessons}</span>
          </div>
        </div>
      </div>

      <div className="container-app py-8">
        {/* 进度条 */}
        <div className="card p-5 mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold">课程进度</h2>
            <span className="text-sm font-semibold" style={{ color: course.color }}>{pct}%</span>
          </div>
          <ProgressBar value={pct} color={course.color} height={10} />
          <p className="text-xs text-slate-400 mt-2">{completedLessons} / {course.totalLessons} 节已完成</p>
        </div>

        {/* 课程目录 */}
        <h2 className="text-lg font-bold mb-4">课程目录</h2>
        <div className="space-y-3">
          {lessons.map((lesson, i) => {
            const p = progress[lesson.id];
            const completed = p?.status === 'completed';
            const unlocked = isUnlocked(lesson.order);
            const meta = MODULE_META[lesson.type];
            return (
              <div
                key={lesson.id}
                className={`card p-4 flex items-center gap-4 transition-all ${unlocked ? 'hover:shadow-md cursor-pointer' : 'opacity-60'}`}
                onClick={() => unlocked && navigate(`/lesson/${lesson.id}`)}
              >
                <div className="shrink-0">
                  {completed ? (
                    <CheckCircle2 size={28} className="text-green-500" />
                  ) : unlocked ? (
                    <div className="w-7 h-7 rounded-full border-2 flex items-center justify-center" style={{ borderColor: meta.color }}>
                      <span className="text-xs font-bold" style={{ color: meta.color }}>{i + 1}</span>
                    </div>
                  ) : (
                    <Lock size={24} className="text-slate-300" />
                  )}
                </div>
                <div className="text-2xl shrink-0">{meta.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="badge" style={{ backgroundColor: meta.color + '20', color: meta.color }}>{meta.label}</span>
                    {p && <span className="text-xs text-slate-400">最高 {p.bestScore} 分 · {p.attempts} 次</span>}
                  </div>
                  <h3 className="font-semibold truncate">{lesson.title}</h3>
                  <p className="text-sm text-slate-500 truncate">{lesson.description}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-amber-500 font-medium hidden sm:flex items-center gap-1">
                    <Star size={13} fill="currentColor" /> {lesson.xpReward}
                  </span>
                  {unlocked ? (
                    completed ? (
                      <button className="btn-secondary !py-2 !px-3 text-xs">复习</button>
                    ) : (
                      <button className="btn-primary !py-2 !px-3 text-xs flex items-center gap-1">
                        <Play size={13} fill="currentColor" /> {p ? '继续' : '开始'}
                      </button>
                    )
                  ) : (
                    <ChevronRight size={18} className="text-slate-300" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
