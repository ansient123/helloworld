import { Trophy, Lock, Sparkles, Flame, Star, Zap, BookOpen, GraduationCap, Target, Award, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLearning } from '../context/LearningContext';
import { ACHIEVEMENTS } from '../data/achievements';

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Sparkles, BookOpen, GraduationCap, Star, Zap, Flame, Trophy, Target, Award, Globe,
};

export default function AchievementsPage() {
  const { user } = useAuth();
  const { unlockedAchievements, totalXP, completedCount, perfectCount } = useLearning();

  if (!user) return null;

  const stats = {
    lessons: completedCount,
    xp: totalXP,
    streak: user.streak,
    perfect: perfectCount,
    languages: new Set(unlockedAchievements.length ? [user.learningLanguage] : []).size,
  };

  const unlockedCount = unlockedAchievements.length;
  const pct = Math.round((unlockedCount / ACHIEVEMENTS.length) * 100);

  return (
    <div className="container-app py-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
          <Trophy size={28} className="text-amber-500" /> 成就墙
        </h1>
        <p className="text-slate-500 mt-1">坚持学习，解锁更多荣誉</p>
      </div>

      {/* 总览 */}
      <div className="card p-6 mb-8 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-sm text-amber-700 font-medium mb-1">已解锁成就</p>
            <p className="text-4xl font-extrabold text-amber-900">
              {unlockedCount}<span className="text-xl text-amber-500">/{ACHIEVEMENTS.length}</span>
            </p>
          </div>
          <div className="flex-1 min-w-[200px] max-w-xs">
            <div className="w-full bg-white/60 rounded-full h-3 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
            </div>
            <p className="text-xs text-amber-700 mt-1.5 text-right">完成 {pct}%</p>
          </div>
        </div>
      </div>

      {/* 成就网格 */}
      <div className="grid sm:grid-cols-2 gap-4">
        {ACHIEVEMENTS.map(a => {
          const Icon = ICONS[a.icon] ?? Trophy;
          const unlocked = unlockedAchievements.includes(a.id);
          const current = stats[a.metric] ?? 0;
          const progress = Math.min(100, Math.round((current / a.threshold) * 100));

          return (
            <div
              key={a.id}
              className={`card p-5 flex items-center gap-4 transition-all ${unlocked ? 'border-2' : 'opacity-75'}`}
              style={unlocked ? { borderColor: a.color + '60', backgroundColor: a.color + '08' } : {}}
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${unlocked ? 'text-white shadow-md' : 'bg-slate-100 text-slate-400'}`}
                style={unlocked ? { backgroundColor: a.color } : {}}
              >
                {unlocked ? <Icon size={26} /> : <Lock size={22} />}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className={`font-bold ${unlocked ? '' : 'text-slate-500'}`}>{a.title}</h3>
                <p className="text-sm text-slate-500 mb-2">{a.description}</p>
                {unlocked ? (
                  <span className="badge text-white" style={{ backgroundColor: a.color }}>已解锁</span>
                ) : (
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                      <span>{current} / {a.threshold}</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-1.5">
                      <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, backgroundColor: a.color }} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
