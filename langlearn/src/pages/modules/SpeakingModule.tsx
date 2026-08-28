import { useEffect, useRef, useState } from 'react';
import { Volume2, Mic, MicOff, ChevronRight, Check, X, MessageCircle, Star } from 'lucide-react';
import type { Lesson } from '../../types';
import { speak } from '../../lib/storage';

interface Props {
  lesson: Lesson;
  speechLang: string;
  onComplete: (score: number) => void;
}

// Web Speech API 类型（部分浏览器支持）
interface SpeechRecognitionResultLike {
  0: { transcript: string };
  isFinal: boolean;
}
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: { length: number; [i: number]: SpeechRecognitionResultLike } }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
}

function getRecognition(lang: string): SpeechRecognitionLike | null {
  const w = window as any;
  const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!SR) return null;
  const rec = new SR();
  rec.lang = lang;
  rec.interimResults = false;
  rec.continuous = false;
  return rec as SpeechRecognitionLike;
}

// 简单的相似度：基于字符重合度（去空格小写）
function similarity(a: string, b: string): number {
  const clean = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  const s1 = clean(a), s2 = clean(b);
  if (!s1 || !s2) return 0;
  if (s1 === s2) return 1;
  // 编辑距离归一化
  const m = s1.length, n = s2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return 1 - dp[m][n] / Math.max(m, n);
}

export default function SpeakingModule({ lesson, speechLang, onComplete }: Props) {
  const items = lesson.speaking ?? [];
  const [index, setIndex] = useState(0);
  const [listening, setListening] = useState(false);
  const [result, setResult] = useState<{ transcript: string; score: number } | null>(null);
  const [rated, setRated] = useState<number[]>([]); // 每题得分
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const supportedRef = useRef<boolean>(!!getRecognition(speechLang));

  useEffect(() => {
    return () => {
      try { recognitionRef.current?.stop(); } catch {}
    };
  }, []);

  if (items.length === 0) return null;
  const item = items[index];
  const isLast = index === items.length - 1;

  const startListen = () => {
    const rec = getRecognition(speechLang);
    if (!rec) return;
    recognitionRef.current = rec;
    setListening(true);
    setResult(null);
    rec.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      const score = Math.round(similarity(transcript, item.text) * 100);
      setResult({ transcript, score });
      setRated(r => [...r, score]);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    try { rec.start(); } catch { setListening(false); }
  };

  const stopListen = () => {
    try { recognitionRef.current?.stop(); } catch {}
    setListening(false);
  };

  const selfRate = (score: number) => {
    setResult({ transcript: '(自我评估)', score });
    setRated(r => [...r, score]);
  };

  const next = () => {
    if (isLast) {
      const avg = rated.length ? Math.round(rated.reduce((a, b) => a + b, 0) / rated.length) : 0;
      onComplete(avg);
    } else {
      setIndex(i => i + 1);
      setResult(null);
    }
  };

  const replay = () => {
    setIndex(i => i + 1);
    setResult(null);
    // 重新计分：把上一题分数替换为本次（允许重试一次）
    // 简化处理：重试不重复计入
  };

  const skip = () => {
    setRated(r => [...r, 60]);
    next();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3 text-sm text-slate-500">
        <span className="flex items-center gap-1.5"><MessageCircle size={15} /> 口语跟读</span>
        <span>{index + 1} / {items.length}</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-1.5 mb-5">
        <div className="bg-emerald-500 h-1.5 rounded-full transition-all" style={{ width: `${((index + 1) / items.length) * 100}%` }} />
      </div>

      <div className="card p-6 mb-5">
        <div className="flex items-center justify-between mb-3">
          <span className="badge bg-emerald-50 text-emerald-600">难度 {'★'.repeat(item.difficulty)}</span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-2xl font-bold leading-snug">{item.text}</p>
            <p className="text-slate-500 mt-2">{item.translation}</p>
          </div>
          <button onClick={() => speak(item.text, speechLang, 0.85)} className="btn-secondary !px-3 shrink-0">
            <Volume2 size={18} /> 听读
          </button>
        </div>
      </div>

      {/* 录音区 */}
      <div className="card p-6 text-center">
        {supportedRef.current ? (
          <>
            <p className="text-sm text-slate-500 mb-4">点击麦克风，大声跟读上方句子</p>
            <button
              onClick={listening ? stopListen : startListen}
              className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto transition-all ${
                listening ? 'bg-red-500 text-white animate-pulse-slow scale-110' : 'bg-emerald-500 text-white hover:bg-emerald-600'
              }`}
            >
              {listening ? <MicOff size={32} /> : <Mic size={32} />}
            </button>
            <p className="text-xs text-slate-400 mt-3">{listening ? '正在聆听... 说完请停止' : '准备就绪'}</p>
          </>
        ) : (
          <>
            <p className="text-sm text-slate-500 mb-4">你的浏览器不支持语音识别，请跟读后自我评估</p>
            <div className="flex justify-center gap-2">
              {[40, 60, 80, 100].map(s => (
                <button key={s} onClick={() => selfRate(s)} className="btn-secondary">
                  <Star size={14} /> {s}
                </button>
              ))}
            </div>
          </>
        )}

        {result && (
          <div className="mt-5 p-4 bg-slate-50 rounded-xl animate-fade-in">
            <div className="flex items-center justify-center gap-2 mb-2">
              {result.score >= 80 ? <Check size={20} className="text-green-600" /> : <X size={20} className="text-orange-500" />}
              <span className="text-2xl font-extrabold" style={{ color: result.score >= 80 ? '#10b981' : '#f97316' }}>
                {result.score}
              </span>
              <span className="text-slate-400 text-sm">分</span>
            </div>
            {result.transcript !== '(自我评估)' && (
              <p className="text-sm text-slate-500">识别结果：{result.transcript}</p>
            )}
            <p className="text-xs text-slate-400 mt-1">
              {result.score >= 90 ? '发音非常标准！' : result.score >= 70 ? '不错，继续加油' : '再多练习几次'}
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-5">
        <button onClick={skip} className="btn-ghost text-slate-400">跳过</button>
        <button onClick={next} disabled={!result} className="btn-primary">
          {isLast ? '完成' : '下一句'} <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
