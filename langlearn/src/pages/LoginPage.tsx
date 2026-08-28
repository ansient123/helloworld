import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Globe2, Mail, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { LANGUAGE_LIST } from '../data/languages';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (res.ok) navigate('/dashboard');
    else setError(res.error ?? '登录失败');
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* 左侧品牌区 */}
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
            连接世界，<br />从掌握一门语言开始
          </h1>
          <p className="text-brand-100 text-lg">
            英语 · 日语 · 韩语，分级课程 + 互动练习 + 个性化路径，打造沉浸式学习体验。
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            {LANGUAGE_LIST.map(l => (
              <span key={l.code} className="badge bg-white/15 text-white backdrop-blur text-sm px-3 py-1">
                <span className="text-base">{l.flag}</span> {l.nativeName}
              </span>
            ))}
          </div>
        </div>
        <p className="relative text-brand-200 text-sm">© 2026 LangBridge · 让语言成为你的桥梁</p>
      </div>

      {/* 右侧表单区 */}
      <div className="lg:flex-1 flex items-center justify-center p-6 lg:p-16 bg-slate-50">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-2xl font-bold">欢迎回来 👋</h2>
            <p className="text-slate-500 mt-1">登录继续你的语言学习之旅</p>
          </div>

          <form onSubmit={submit} className="space-y-5">
            <div>
              <label className="label">邮箱</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  className="input pl-11"
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>
            </div>
            <div>
              <label className="label">密码</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  className="input pl-11"
                  placeholder="请输入密码"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
                <AlertCircle size={16} /> {error}
              </div>
            )}

            <button type="submit" className="btn-primary w-full !py-3" disabled={loading}>
              {loading ? '登录中...' : '登 录'}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            还没有账号？ <Link to="/register" className="text-brand-600 font-medium hover:underline">立即注册</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
