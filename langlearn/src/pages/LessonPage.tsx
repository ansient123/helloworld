import { useEffect, useState, type ReactNode } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Star, CheckCircle2, XCircle } from 'lucide-react';
import { getLesson } from '../data/lessons';
import { LANGUAGES, SPEECH_LANG } from '../data/languages';
import { useLearning } from '../context/LearningContext';
import type { ModuleType } from '../types';
import VocabularyModule from './modules/VocabularyModule';
import GrammarModule from './modules/GrammarModule';
import SpeakingModule from './modules/SpeakingModule';
import ListeningModule from './modules/ListeningModule';

const MODULE_LABEL: Record<ModuleType, string> = {
  vocabulary: '单词记忆',
  grammar: '语法练习',
  speaking: '口语跟读',
  listening: '听力训练',
};

const MODULE_COLOR: Record<ModuleType, string> = {
  vocabulary: '#3b82f6',
  grammar: '#8b5cf6',
  speaking: '#10b981',
  listening: '#f59e0b',
};

export default function LessonPage() {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { recordSession, getLessonProgress } = useLearning();
  const lesson = lessonId ? getLesson(lessonId) : undefined;

  const [startTime] = useState(Date.now());
  const [finished, setFinished] = useState<{ score: number; xp: number } | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [lessonId]);

  if (!lesson) {
    return (
      <div className="container-app py-16 text-center">
        <p className="text-slate-500">课程不存在</p>
        <button onClick={() => navigate(-1)} className="btn-secondary mt-4">返回</button>
      </div>
    );
  }

  const lang = LANGUAGES[lesson.courseId.startsWith('en') ? 'en' : lesson.courseId.startsWith('ja') ? 'ja' : 'ko'];
  const speechLang = SPEECH_LANG[lang.code];
  const prevProgress = getLessonProgress(lesson.id);

  const handleComplete = (score: number) => {
    const timeSpentSec = Math.max(1, Math.round((Date.now() - startTime) / 1000));
    const xp = Math.round((score / 100) * lesson.xpReward);
    recordSession(lesson.id, lesson.type, score, timeSpentSec);
    setFinished({ score, xp });
  };

  const renderModule = (): ReactNode => {
    const props = { lesson, speechLang, onComplete: handleComplete };
    switch (lesson.type) {
      case 'vocabulary': return <VocabularyModule {...props} />;
      case 'grammar': return <GrammarModule {...props} />;
      case 'speaking': return <SpeakingModule {...props} />;
      case 'listening': return <ListeningModule {...props} />;
      default: return null;
    }
  };

  if (finished) {
    const isPass = finished.score >= 60;
    const isPerfect = finished.score >= 100;
    return (
      <div className="container-app py-10 max-w-2xl">
        <div className="card p-8 text-center animate-slide-up">
          <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-5 ${isPass ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
            {isPass ? <CheckCircle2 size={44} /> : <XCircle size={44} />}
          </div>
          <h2 className="text-2xl font-bold mb-1">{isPerfect ? '完美通关！🏆' : isPass ? '完成本课！' : '继续努力！'}</h2>
          <p className="text-slate-500 mb-6">{lesson.title}</p>

          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="card p-4">
              <div className="text-3xl font-extrabold" style={{ color: MODULE_COLOR[lesson.type] }}>{finished.score}</div>
              <div className="text-xs text-slate-500 mt-1">得分</div>
            </div>
            <div className="card p-4">
              <div className="text-3xl font-extrabold text-amber-500">+{finished.xp}</div>
              <div className="text-xs text-slate-500 mt-1">经验值</div>
            </div>
            <div className="card p-4">
              <div className="text-3xl font-extrabold text-slate-700">{Math.max(1, Math.round((Date.now() - startTime) / 60000))}</div>
              <div className="text-xs text-slate-500 mt-1">分钟</div>
            </div>
          </div>

          {prevProgress && prevProgress.attempts > 1 && (
            <p className="text-sm text-slate-500 mb-6">
              本次是第 {prevProgress.attempts} 次练习，历史最高 {prevProgress.bestScore} 分
            </p>
          )}

          <div className="flex gap-3 justify-center">
            <button onClick={() => { setFinished(null); window.scrollTo(0, 0); navigate(0); }} className="btn-secondary">再练一次</button>
            <button onClick={() => navigate(`/courses/${lesson.courseId}`)} className="btn-primary">返回课程</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-app py-6 max-w-3xl">
      <button onClick={() => navigate(-1)} className="btn-ghost !px-2 mb-4 -ml-2">
        <ArrowLeft size={18} /> 返回
      </button>

      <div className="card p-6 mb-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="badge text-white" style={{ backgroundColor: MODULE_COLOR[lesson.type] }}>
                {MODULE_LABEL[lesson.type]}
              </span>
              <span className="badge bg-slate-100 text-slate-600">{lang.flag} {lang.name}</span>
            </div>
            <h1 className="text-2xl font-bold">{lesson.title}</h1>
            <p className="text-slate-500 mt-1">{lesson.description}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="flex items-center gap-1 text-amber-500 font-semibold">
              <Star size={16} fill="currentColor" /> {lesson.xpReward} XP
            </div>
            {prevProgress && (
              <div className="text-xs text-slate-400 mt-1">
                最佳 {prevProgress.bestScore} 分 · {prevProgress.attempts} 次
              </div>
            )}
          </div>
        </div>
      </div>

      {renderModule()}
    </div>
  );
}
