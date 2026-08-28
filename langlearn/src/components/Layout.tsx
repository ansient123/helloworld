import { useState, type ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Users, Trophy, User as UserIcon, LogOut, Menu, X, Flame, Zap, Globe2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLearning } from '../context/LearningContext';

const navItems = [
  { to: '/dashboard', label: '学习中心', icon: LayoutDashboard },
  { to: '/courses', label: '课程', icon: BookOpen },
  { to: '/community', label: '社区', icon: Users },
  { to: '/achievements', label: '成就', icon: Trophy },
  { to: '/profile', label: '我的', icon: UserIcon },
];

export default function Layout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const { totalXP } = useLearning();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/70">
        <div className="container-app flex h-16 items-center justify-between gap-4">
          <Link to="/dashboard" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white shadow-sm shadow-brand-600/30">
              <Globe2 size={20} />
            </div>
            <span className="text-lg font-bold tracking-tight hidden sm:block">语桥 <span className="text-brand-600">LangBridge</span></span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`
                }
              >
                <item.icon size={17} />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {user && (
              <div className="hidden sm:flex items-center gap-2">
                <span className="badge bg-orange-50 text-orange-600">
                  <Flame size={13} /> {user.streak} 天
                </span>
                <span className="badge bg-amber-50 text-amber-600">
                  <Zap size={13} /> {totalXP} XP
                </span>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="hidden md:inline-flex btn-ghost !px-2.5"
              title="退出登录"
            >
              <LogOut size={18} />
            </button>
            <button
              className="md:hidden btn-ghost !px-2"
              onClick={() => setMobileOpen(v => !v)}
              aria-label="菜单"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white">
            <div className="container-app py-3 space-y-1">
              {navItems.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium ${
                      isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  <item.icon size={18} />
                  {item.label}
                </NavLink>
              ))}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                <LogOut size={18} /> 退出登录
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="container-app py-6 text-center text-sm text-slate-500">
          <p>语桥 LangBridge · 沉浸式多语种学习平台</p>
          <p className="mt-1 text-xs text-slate-400">英语 · 日语 · 韩语 · 持续学习中</p>
        </div>
      </footer>
    </div>
  );
}
