import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Globe2, Mail, Lock, User as UserIcon, AlertCircle, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { LANGUAGE_LIST } from '../data/languages';
import type { LanguageCode, CEFRLevel } from '../types';

const LEVELS: { value: CEFRLevel; label: string; desc: string }[] = [
  { value: 'A1', label: 'A1 入门', desc: '零基础起步' },
  { value: 'A2', label: 'A2 初级', desc: '简单交流' },
  { value: 'B1', label: 'B1 中级', desc: '流利表达' },
  { value: 'B2', label: 'B2 中高级', desc: '深入讨论' },
];

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    email: '',
    username: '',
    password: '',
    confirm: '',
    learningLanguage: 'en' as LanguageCode,
    targetLevel: 'A1' as CEFRLevel,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k: keyof typeof form, v: string) => setForm(f => ({ ...f, [k]: v }));

  const next = () => {
    setError('');
    if (!form.email.includes('@')) return setError('请输入有效邮箱');
    if (form.username.length < 2) return setError('用户名至少 2 个字符');
    if (form.password.length < 6) return setError('密码至少 6 位');
    if (form.password !== form.confirm) return setError('两次密码不一致');
    setStep(2);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await register(form.email, form.username, form.password, form.learningLanguage, form.targetLevel);
    setLoading(false);
    if (res.ok) navigate('/dashboard');
    else setError(res.error ?? '注册失败');
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <div className="lg:flex-1 bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white p-8 lg:p-16 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 70% 60%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <Link to="/" className="relative flex items-center gap-2 w-fit">
          <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center">
            <Globe2 size={22} />
          </div>
          <span className="text-xl font-bold">语桥 LangBridge</span>
        </Link>
        <div className="relative space-y-6 max-w-md py-12">
          <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight text-balance">
            加入语桥，<br />开启你的语言之旅
          </h1>
          <p className="text-brand-100 text-lg">
            个性化学习路径 · 互动练习 · 社区交流 · 成就激励，让学习更有趣。
          </p>
          <ul className="space-y-2.5 text-brand-50">
            {['分级课程体系，从入门到流利', '单词 · 语法 · 口语 · 听力四维练习', '智能推荐，量身定制学习路径'].map(t => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center"><Check size={12} /></span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-brand-200 text-sm">© 2026 LangBridge · 让语言成为你的桥梁</p>
      </div>

      <div className="lg:flex-1 flex items-center justify-center p-6 lg:p-16 bg-slate-50">
        <div className="w-full max-w-md">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className={`badge ${step >= 1 ? 'bg-brand-100 text-brand-700' : 'bg-slate-100 text-slate-500'}`}>1</span>
              <span className="text-sm font-medium text-slate-700">账号信息</span>
              <div className="flex-1 h-px bg-slate-200" />
              <span className={`badge ${step >= 2 ? 'bg-brand-100 text-brand-700' : 'bg-slate-100 text-slate-500'}`}>2</span>
              <span className={`text-sm font-medium ${step >= 2 ? 'text-slate-700' : 'text-slate-400'}`}>学习偏好</span>
            </div>
          </div>

          {step === 1 && (
            <form onSubmit={e => { e.preventDefault(); next(); }} className="space-y-4">
              <div>
                <label className="label">邮箱</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="email" className="input pl-11" placeholder="you@example.com" value={form.email} onChange={e => set('email', e.target.value)} required />
                </div>
              </div>
              <div>
                <label className="label">用户名</label>
                <div className="relative">
                  <UserIcon size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="text" className="input pl-11" placeholder="给自己起个名字" value={form.username} onChange={e => set('username', e.target.value)} required />
                </div>
              </div>
              <div>
                <label className="label">密码</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="password" className="input pl-11" placeholder="至少 6 位" value={form.password} onChange={e => set('password', e.target.value)} required />
                </div>
              </div>
              <div>
                <label className="label">确认密码</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="password" className="input pl-11" placeholder="再输入一次" value={form.confirm} onChange={e => set('confirm', e.target.value)} required />
                </div>
              </div>
              {error && (
                <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
                  <AlertCircle size={16} /> {error}
                </div>
              )}
              <button type="submit" className="btn-primary w-full !py-3">下一步</button>
              <p className="text-center text-sm text-slate-500">
                已有账号？ <Link to="/login" className="text-brand-600 font-medium hover:underline">去登录</Link>
              </p>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={submit} className="space-y-5">
              <div>
                <label className="label">我想学习</label>
                <div className="grid grid-cols-3 gap-3">
                  {LANGUAGE_LIST.map(l => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => set('learningLanguage', l.code)}
                      className={`card p-4 text-center transition-all ${form.learningLanguage === l.code ? 'ring-2 ring-brand-500 border-brand-300' : 'hover:border-slate-300'}`}
                    >
                      <div className="text-3xl mb-1">{l.flag}</div>
                      <div className="text-sm font-semibold">{l.name}</div>
                      <div className="text-xs text-slate-400">{l.nativeName}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="label">目标水平</label>
                <div className="grid grid-cols-2 gap-3">
                  {LEVELS.map(lv => (
                    <button
                      key={lv.value}
                      type="button"
                      onClick={() => set('targetLevel', lv.value)}
                      className={`card p-3 text-left transition-all ${form.targetLevel === lv.value ? 'ring-2 ring-brand-500 border-brand-300' : 'hover:border-slate-300'}`}
                    >
                      <div className="text-sm font-semibold">{lv.label}</div>
                      <div className="text-xs text-slate-400">{lv.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
              {error && (
                <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
                  <AlertCircle size={16} /> {error}
                </div>
              )}
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="btn-secondary flex-1">上一步</button>
                <button type="submit" className="btn-primary flex-1" disabled={loading}>
                  {loading ? '注册中...' : '完成注册'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
