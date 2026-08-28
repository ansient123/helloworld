import { useState } from 'react';
import { Volume2, ChevronRight, BookOpen, Check, X, GraduationCap, Lightbulb } from 'lucide-react';
import type { Lesson } from '../../types';
import { speak } from '../../lib/storage';

interface Props {
  lesson: Lesson;
  speechLang: string;
  onComplete: (score: number) => void;
}

type Phase = 'learn' | 'quiz';

export default function GrammarModule({ lesson, speechLang, onComplete }: Props) {
  const grammar = lesson.grammar ?? [];
  const [phase, setPhase] = useState<Phase>('learn');
  const [gIndex, setGIndex] = useState(0);

  // quiz: 把每个语法点的例句挖空，让用户填正确的部分
  // 这里简化为：从所有例句生成选择题，问"下列哪个用法正确"
  const allExamples = grammar.flatMap(g => g.examples.map((ex, i) => ({ ...ex, grammarTitle: g.title, pattern: g.pattern, gid: g.id, idx: i })));
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(0);

  if (grammar.length === 0) return null;

  // 为每道题：把目标例句翻译作为题干，给出 4 个原句选项（1 正确 + 3 干扰）
  const buildQuiz = (targetEx: typeof allExamples[number]) => {
    const others = allExamples.filter(e => e.gid !== targetEx.gid || e.idx !== targetEx.idx);
    const distractors = others.sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [...distractors, targetEx].sort(() => Math.random() - 0.5);
    return { target: targetEx, options };
  };

  // 保证 quiz 数量
  const quizCount = Math.min(allExamples.length, 4);
  const quizPool = allExamples.slice(0, quizCount);

  if (phase === 'learn') {
    const g = grammar[gIndex];
    const isLast = gIndex === grammar.length - 1;
    return (
      <div>
        <div className="flex items-center justify-between mb-3 text-sm text-slate-500">
          <span className="flex items-center gap-1.5"><BookOpen size={15} /> 语法讲解</span>
          <span>{gIndex + 1} / {grammar.length}</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-1.5 mb-5">
          <div className="bg-violet-500 h-1.5 rounded-full transition-all" style={{ width: `${((gIndex + 1) / grammar.length) * 100}%` }} />
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap size={20} className="text-violet-500" />
            <h3 className="text-lg font-bold">{g.title}</h3>
          </div>

          <div className="bg-violet-50 border border-violet-100 rounded-xl p-4 mb-4">
            <p className="text-xs text-violet-500 font-medium mb-1">句型</p>
            <p className="font-mono text-violet-900 font-semibold">{g.pattern}</p>
          </div>

          <div className="flex gap-2 mb-4">
            <Lightbulb size={18} className="text-amber-500 shrink-0 mt-0.5" />
            <p className="text-slate-700 leading-relaxed">{g.explanation}</p>
          </div>

          <div className="space-y-2">
            <p className="text-xs text-slate-400 font-medium">例句</p>
            {g.examples.map((ex, i) => (
              <div key={i} className="flex items-start justify-between gap-3 p-3 bg-slate-50 rounded-xl">
                <div>
                  <p className="font-medium">{ex.sentence}</p>
                  <p className="text-sm text-slate-500 mt-0.5">{ex.translation}</p>
                </div>
                <button onClick={() => speak(ex.sentence, speechLang)} className="btn-ghost !px-2 !py-2 text-violet-600 shrink-0">
                  <Volume2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between mt-5">
          <button
            onClick={() => setGIndex(i => Math.max(0, i - 1))}
            className="btn-secondary"
            disabled={gIndex === 0}
          >
            上一条
          </button>
          <button onClick={() => isLast ? setPhase('quiz') : setGIndex(i => i + 1)} className="btn-primary">
            {isLast ? '开始练习' : <>下一条 <ChevronRight size={16} /></>}
          </button>
        </div>
      </div>
    );
  }

  // quiz
  if (qIndex >= quizPool.length) {
    const score = Math.round((correct / quizPool.length) * 100);
    return (
      <div className="card p-8 text-center animate-slide-up">
        <GraduationCap size={40} className="mx-auto text-violet-500 mb-3" />
        <h3 className="text-xl font-bold mb-1">练习完成！</h3>
        <p className="text-slate-500 mb-5">答对 {correct} / {quizPool.length} 题</p>
        <button onClick={() => onComplete(score)} className="btn-primary">查看结果</button>
      </div>
    );
  }

  const q = buildQuiz(quizPool[qIndex]);
  const answer = (i: number) => {
    if (answered) return;
    setSelected(i);
    setAnswered(true);
    if (q.options[i].gid === q.target.gid && q.options[i].idx === q.target.idx) setCorrect(c => c + 1);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3 text-sm text-slate-500">
        <span className="flex items-center gap-1.5"><BookOpen size={15} /> 语法练习</span>
        <span>{qIndex + 1} / {quizPool.length}</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-1.5 mb-5">
        <div className="bg-violet-500 h-1.5 rounded-full transition-all" style={{ width: `${(qIndex / quizPool.length) * 100}%` }} />
      </div>

      <div className="card p-6 mb-4">
        <p className="text-sm text-slate-500 mb-1">请选出与下列中文对应的原句</p>
        <p className="text-lg font-medium">"{q.target.translation}"</p>
        <p className="text-xs text-violet-500 mt-2">考点：{q.target.grammarTitle}</p>
      </div>

      <div className="space-y-3">
        {q.options.map((opt, i) => {
          const isCorrect = opt.gid === q.target.gid && opt.idx === q.target.idx;
          const isSelected = selected === i;
          let cls = 'card p-4 text-left hover:border-violet-300 transition-all flex items-center justify-between gap-3';
          if (answered) {
            if (isCorrect) cls = 'card p-4 text-left border-green-400 bg-green-50 flex items-center justify-between gap-3';
            else if (isSelected) cls = 'card p-4 text-left border-red-400 bg-red-50 flex items-center justify-between gap-3';
            else cls = 'card p-4 text-left opacity-60 flex items-center justify-between gap-3';
          }
          return (
            <button key={i} onClick={() => answer(i)} className={cls} disabled={answered}>
              <span className="font-medium">{opt.sentence}</span>
              <span className="flex items-center gap-2 shrink-0">
                <button onClick={(e) => { e.stopPropagation(); speak(opt.sentence, speechLang); }} className="btn-ghost !px-1.5 !py-1.5 text-violet-600">
                  <Volume2 size={14} />
                </button>
                {answered && isCorrect && <Check size={16} className="text-green-600" />}
                {answered && isSelected && !isCorrect && <X size={16} className="text-red-600" />}
              </span>
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="flex justify-end mt-5">
          <button onClick={() => { setQIndex(i => i + 1); setSelected(null); setAnswered(false); }} className="btn-primary">
            {qIndex + 1 === quizPool.length ? '完成' : '下一题'} <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
