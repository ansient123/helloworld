import { useState } from 'react';
import { Volume2, ChevronLeft, ChevronRight, RotateCcw, Check, Brain, Sparkles } from 'lucide-react';
import type { Lesson } from '../../types';
import { speak } from '../../lib/storage';

interface Props {
  lesson: Lesson;
  speechLang: string;
  onComplete: (score: number) => void;
}

type Phase = 'learn' | 'quiz';

export default function VocabularyModule({ lesson, speechLang, onComplete }: Props) {
  const items = lesson.vocabulary ?? [];
  const [phase, setPhase] = useState<Phase>('learn');
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // quiz state
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(0);

  if (items.length === 0) return null;

  const item = items[index];
  const isLast = index === items.length - 1;

  const next = () => {
    if (isLast) {
      setPhase('quiz');
      setQIndex(0);
    } else {
      setIndex(i => i + 1);
      setFlipped(false);
    }
  };

  // 生成 quiz：根据当前词的中文释义，从所有词中选 3 个干扰项
  const buildQuestion = (targetIdx: number) => {
    const target = items[targetIdx];
    const distractors = items.filter((_, i) => i !== targetIdx).sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [...distractors, target].sort(() => Math.random() - 0.5);
    return { target, options };
  };

  const currentQ = buildQuestion(qIndex);
  const quizDone = qIndex >= items.length;

  const answer = (optionIdx: number) => {
    if (answered) return;
    setSelected(optionIdx);
    setAnswered(true);
    if (currentQ.options[optionIdx].id === currentQ.target.id) {
      setCorrect(c => c + 1);
    }
  };

  const nextQuestion = () => {
    setQIndex(i => i + 1);
    setSelected(null);
    setAnswered(false);
  };

  // 学习阶段
  if (phase === 'learn') {
    return (
      <div>
        <div className="flex items-center justify-between mb-3 text-sm text-slate-500">
          <span className="flex items-center gap-1.5"><Brain size={15} /> 学习卡片</span>
          <span>{index + 1} / {items.length}</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-1.5 mb-5">
          <div className="bg-brand-500 h-1.5 rounded-full transition-all" style={{ width: `${((index + 1) / items.length) * 100}%` }} />
        </div>

        <div
          className="card relative h-72 flex flex-col items-center justify-center p-8 cursor-pointer select-none transition-all hover:shadow-md"
          style={{ perspective: '1000px' }}
          onClick={() => setFlipped(f => !f)}
        >
          {!flipped ? (
            <div className="text-center animate-fade-in">
              <button
                onClick={(e) => { e.stopPropagation(); speak(item.word, speechLang); }}
                className="absolute top-4 right-4 btn-ghost !px-2 !py-2"
                title="听发音"
              >
                <Volume2 size={20} />
              </button>
              <div className="text-4xl font-bold mb-3">{item.word}</div>
              <div className="text-slate-400 text-lg">{item.pronunciation}</div>
              {item.partOfSpeech && <span className="badge bg-slate-100 text-slate-500 mt-3">{item.partOfSpeech}</span>}
              <p className="text-xs text-slate-400 mt-6">点击卡片查看释义</p>
            </div>
          ) : (
            <div className="text-center animate-fade-in">
              <div className="text-3xl font-bold text-brand-600 mb-3">{item.translation}</div>
              <div className="mt-4 p-3 bg-slate-50 rounded-xl text-left">
                <p className="text-sm text-slate-700 italic">"{item.example}"</p>
                <p className="text-xs text-slate-400 mt-1">{item.exampleTranslation}</p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); speak(item.example, speechLang); }}
                className="mt-3 btn-ghost text-brand-600"
              >
                <Volume2 size={15} /> 听例句
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mt-5">
          <button
            onClick={() => { setIndex(0); setFlipped(false); }}
            className="btn-ghost"
            disabled={index === 0}
          >
            <RotateCcw size={16} /> 重头
          </button>
          <button onClick={next} className="btn-primary">
            {isLast ? '开始测试' : '下一个'} <ChevronRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  // 测验阶段
  if (quizDone) {
    const score = Math.round((correct / items.length) * 100);
    return (
      <div className="card p-8 text-center animate-slide-up">
        <Sparkles size={40} className="mx-auto text-amber-500 mb-3" />
        <h3 className="text-xl font-bold mb-1">测试完成！</h3>
        <p className="text-slate-500 mb-5">答对 {correct} / {items.length} 题</p>
        <button onClick={() => onComplete(score)} className="btn-primary">查看结果</button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-3 text-sm text-slate-500">
        <span className="flex items-center gap-1.5"><Brain size={15} /> 词汇测试</span>
        <span>{qIndex + 1} / {items.length}</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-1.5 mb-5">
        <div className="bg-brand-500 h-1.5 rounded-full transition-all" style={{ width: `${((qIndex) / items.length) * 100}%` }} />
      </div>

      <div className="card p-6 mb-5">
        <p className="text-sm text-slate-500 mb-2">这个词的意思是？</p>
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold">{currentQ.target.word}</span>
          <button onClick={() => speak(currentQ.target.word, speechLang)} className="btn-ghost !px-2 !py-2 text-brand-600">
            <Volume2 size={18} />
          </button>
        </div>
        <p className="text-slate-400 text-sm mt-1">{currentQ.target.pronunciation}</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {currentQ.options.map((opt, i) => {
          const isCorrect = opt.id === currentQ.target.id;
          const isSelected = selected === i;
          let cls = 'card p-4 text-left hover:border-brand-300 transition-all';
          if (answered) {
            if (isCorrect) cls = 'card p-4 text-left border-green-400 bg-green-50';
            else if (isSelected) cls = 'card p-4 text-left border-red-400 bg-red-50';
            else cls = 'card p-4 text-left opacity-60';
          }
          return (
            <button key={opt.id} onClick={() => answer(i)} className={cls} disabled={answered}>
              <span className="font-medium">{opt.translation}</span>
              {answered && isCorrect && <Check size={18} className="inline ml-2 text-green-600" />}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="flex justify-end mt-5">
          <button onClick={nextQuestion} className="btn-primary">
            {qIndex + 1 === items.length ? '完成' : '下一题'} <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
