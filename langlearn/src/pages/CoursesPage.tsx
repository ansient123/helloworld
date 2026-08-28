import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLearning } from '../context/LearningContext';
import { COURSES } from '../data/courses';
import { LANGUAGE_LIST } from '../data/languages';
import { getLessonsByCourse } from '../data/lessons';
import ProgressBar from '../components/ProgressBar';
import type { LanguageCode } from '../types';

export default function CoursesPage() {
  const { user } = useAuth();
  const { progress } = useLearning();
  const [activeLang, setActiveLang] = useState<LanguageCode | 'all'>('all');

  if (!user) return null;

  const filtered = activeLang === 'all' ? COURSES : COURSES.filter(c => c.language === activeLang);

  return (
    <div className="container-app py-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">课程中心</h1>
        <p className="text-slate-500 mt-1">分级课程体系，从入门到流利，循序渐进</p>
      </div>

      {/* 语言筛选 */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setActiveLang('all')}
          className={`badge px-3 py-1.5 text-sm ${activeLang === 'all' ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
        >
          全部
        </button>
        {LANGUAGE_LIST.map(l => (
          <button
            key={l.code}
            onClick={() => setActiveLang(l.code)}
            className={`badge px-3 py-1.5 text-sm ${activeLang === l.code ? 'text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            style={activeLang === l.code ? { backgroundColor: l.accent } : {}}
          >
            {l.flag} {l.name}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(course => {
          const lessons = getLessonsByCourse(course.id);
          const completedLessons = lessons.filter(l => progress[l.id]?.status === 'completed').length;
          const pct = course.totalLessons ? Math.round((completedLessons / course.totalLessons) * 100) : 0;
          const lang = LANGUAGE_LIST.find(l => l.code === course.language)!;
          const isMyLang = user.learningLanguage === course.language;
          return (
            <Link
              key={course.id}
              to={`/courses/${course.id}`}
              className="card overflow-hidden hover:shadow-md transition-all group"
            >
              <div className="h-28 relative flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${course.color}, ${course.color}dd)` }}>
                <span className="text-5xl">{course.emoji}</span>
                {isMyLang && (
                  <span className="absolute top-3 right-3 badge bg-white/90 text-slate-700">学习中</span>
                )}
                <span className="absolute top-3 left-3 badge bg-white/90" style={{ color: course.color }}>{course.level}</span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                  <span>{lang.flag} {lang.name}</span>
                </div>
                <h3 className="font-bold text-lg mb-1 group-hover:text-brand-600 transition-colors">{course.title}</h3>
                <p className="text-sm text-slate-500 line-clamp-2 mb-4">{course.description}</p>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="flex items-center gap-1"><BookOpen size={13} /> {course.totalLessons} 节</span>
                  <span className="flex items-center gap-1"><Clock size={13} /> 约 {course.estimatedHours}h</span>
                </div>
                <ProgressBar value={pct} color={course.color} />
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-slate-500">{completedLessons}/{course.totalLessons} 已完成</span>
                  <span className="text-xs font-medium text-brand-600 flex items-center gap-0.5 group-hover:gap-1.5 transition-all">
                    {pct > 0 ? '继续' : '开始'} <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
