import { useEffect, useRef, useState } from 'react';
import { Volume2, ChevronRight, Check, X, Headphones, Eye, EyeOff } from 'lucide-react';
import type { Lesson } from '../../types';
import { speak } from '../../lib/storage';

interface Props {
  lesson: Lesson;
  speechLang: string;
  onComplete: (score: number) => void;
}

export default function ListeningModule({ lesson, speechLang, onComplete }: Props) {
  const items = lesson.listening ?? [];
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [played, setPlayed] = useState(false);
  const playCountRef = useRef(0);

  useEffect(() => {
    setPlayed(false);
    playCountRef.current = 0;
  }, [index]);

  if (items.length === 0) return null;
  const item = items[index];
  const isLast = index === items.length - 1;

  const play = () => {
    speak(item.transcript, speechLang, 0.9);
    setPlayed(true);
    playCountRef.current += 1;
  };

  const answer = (i: number) => {
    if (answered) return;
    setSelected(i);
    setAnswered(true);
    if (i === item.answer) setCorrect(c => c + 1);
  };

  const next = () => {
    if (isLast) {
      const score = Math.round((correct / items.length) * 100);
      onComplete(score);
    } else {
      setIndex(i => i + 1);
      setSelected(null);
      setAnswered(false);
      setShowTranscript(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3 text-sm text-slate-500">
        <span className="flex items-center gap-1.5"><Headphones size={15} /> 听力训练</span>
        <span>{index + 1} / {items.length}</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-1.5 mb-5">
        <div className="bg-amber-500 h-1.5 rounded-full transition-all" style={{ width: `${(index / items.length) * 100}%` }} />
      </div>

      <div className="card p-8 text-center mb-5">
        <p className="text-sm text-slate-500 mb-4">点击播放，仔细听然后回答问题</p>
        <button
          onClick={play}
          className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-white flex items-center justify-center mx-auto hover:scale-105 transition-transform shadow-lg shadow-amber-500/30"
        >
          <Volume2 size={40} />
        </button>
        <p className="text-xs text-slate-400 mt-4">
          {played ? `已播放 ${playCountRef.current} 次 · 可重复收听` : '准备播放'}
        </p>
      </div>

      <div className="card p-5 mb-5">
        <p className="text-sm font-medium text-slate-700 mb-3">问题：{item.question}</p>
        <div className="space-y-2.5">
          {item.options.map((opt, i) => {
            const isCorrect = i === item.answer;
            const isSelected = selected === i;
            let cls = 'w-full text-left card p-3.5 hover:border-amber-300 transition-all';
            if (answered) {
              if (isCorrect) cls = 'w-full text-left card p-3.5 border-green-400 bg-green-50';
              else if (isSelected) cls = 'w-full text-left card p-3.5 border-red-400 bg-red-50';
              else cls = 'w-full text-left card p-3.5 opacity-60';
            }
            return (
              <button key={i} onClick={() => answer(i)} className={cls} disabled={answered || !played}>
                <span className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-xs font-semibold shrink-0">
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                  {answered && isCorrect && <Check size={16} className="text-green-600 ml-auto" />}
                  {answered && isSelected && !isCorrect && <X size={16} className="text-red-600 ml-auto" />}
                </span>
              </button>
            );
          })}
        </div>
        {!played && <p className="text-xs text-slate-400 mt-3 text-center">请先播放音频</p>}
      </div>

      {answered && (
        <div className="card p-4 mb-5 bg-slate-50">
          <button
            onClick={() => setShowTranscript(s => !s)}
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            {showTranscript ? <EyeOff size={16} /> : <Eye size={16} />}
            {showTranscript ? '隐藏原文' : '查看听力原文'}
          </button>
          {showTranscript && (
            <div className="mt-3 animate-fade-in">
              <p className="text-slate-700">{item.transcript}</p>
              <p className="text-sm text-slate-400 mt-1">{item.translation}</p>
              <button onClick={play} className="btn-ghost mt-2 text-amber-600 !px-2">
                <Volume2 size={14} /> 再听一次
              </button>
            </div>
          )}
        </div>
      )}

      {answered && (
        <div className="flex justify-end">
          <button onClick={next} className="btn-primary">
            {isLast ? '完成' : '下一题'} <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
