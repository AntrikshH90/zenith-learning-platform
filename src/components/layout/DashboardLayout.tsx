import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, Code2, Settings, Brain, Trophy,
  Zap, Bell, LogOut, Menu, BookMarked, Target
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ZenithLogoMark } from '../../ZenithLogo';
import PageTransition from '../ui/PageTransition';

const navItems = [
  { path: '/dashboard', label: 'DASHBOARD', icon: LayoutDashboard },
  { path: '/courses', label: 'COURSES', icon: BookOpen },
  { path: '/notes', label: 'LIBRARY', icon: BookMarked },
  { path: '/quizzes', label: 'QUIZZES', icon: Brain },
  { path: '/practice', label: 'PRACTICE', icon: Code2 },
  { path: '/leaderboard', label: 'RANKINGS', icon: Trophy },
  { path: '/settings', label: 'SETTINGS', icon: Settings },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/notes') return location.pathname.startsWith('/notes');
    if (path === '/quizzes') return location.pathname.startsWith('/quizzes');
    if (path === '/courses') return location.pathname.startsWith('/courses');
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen bg-z-black flex">
      {sidebarOpen && <div className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-[250px] bg-z-dark border-r border-z-border flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center gap-3 px-5 py-5 border-b border-z-border">
          <ZenithLogoMark size={28} glow />
          <span className="font-syne text-[16px] font-bold tracking-[0.2em] text-white">ZENITH</span>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-0.5">
          {navItems.map(item => (
            <button key={item.path} onClick={() => { navigate(item.path); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-instrument text-[13px] tracking-wide transition-all duration-200 ${
                isActive(item.path)
                  ? 'text-accent bg-accent/[0.06] border border-accent/12'
                  : 'text-z-muted hover:text-z-text hover:bg-z-panel border border-transparent'
              }`}>
              <item.icon className="w-[17px] h-[17px]" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Weekly Goal */}
        <div className="mx-3 mb-3 p-4 bg-z-panel border border-z-border rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="font-space text-[9px] tracking-[0.25em] text-accent">WEEKLY GOAL</span>
            <Target className="w-3 h-3 text-accent" />
          </div>
          <div className="w-full bg-z-card rounded-full h-1.5 mb-1.5">
            <div className="bg-gradient-to-r from-accent to-accent-light h-1.5 rounded-full" style={{ width: '65%' }} />
          </div>
          <div className="font-fira text-[9px] text-z-muted">13 / 20 tasks</div>
        </div>

        <button onClick={() => { logout(); navigate('/'); }} className="mx-3 mb-4 flex items-center gap-3 px-4 py-2.5 rounded-xl font-instrument text-[13px] text-z-muted hover:text-neon-red hover:bg-neon-red/[0.04] transition-all border border-transparent">
          <LogOut className="w-[17px] h-[17px]" /> SIGN OUT
        </button>
      </aside>

      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 glass-dark border-b border-z-border">
          <div className="flex items-center justify-between px-5 lg:px-8 py-3">
            <div className="flex items-center gap-4">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-z-muted hover:text-accent transition-colors"><Menu className="w-5 h-5" /></button>
              <div className="hidden md:flex items-center gap-6 font-instrument text-[13px] tracking-wide text-z-muted">
                <button onClick={() => navigate('/courses')} className="hover:text-accent transition-colors">Curriculum</button>
                <button onClick={() => navigate('/practice')} className="hover:text-accent transition-colors">Simulator</button>
                <button onClick={() => navigate('/notes')} className="hover:text-accent transition-colors">Library</button>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-z-panel border border-z-border rounded-full px-4 py-2">
                <Zap className="w-3.5 h-3.5 text-accent" />
                <span className="font-syne text-sm font-bold text-white">{user?.xp || 0}</span>
                <span className="font-space text-[9px] tracking-[0.15em] text-z-muted">XP</span>
              </div>
              <button className="relative text-z-muted hover:text-accent transition-colors p-2">
                <Bell className="w-[17px] h-[17px]" />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-accent rounded-full" />
              </button>
              <div className="w-9 h-9 bg-accent/[0.06] border border-accent/15 rounded-full flex items-center justify-center cursor-pointer hover:border-accent/30 transition-colors" onClick={() => navigate('/settings')}>
                <span className="font-syne text-sm font-bold text-accent">{user?.avatar || 'U'}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-5 lg:p-8">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
      </div>
    </div>
  );
}
