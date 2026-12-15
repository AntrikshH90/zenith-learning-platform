import { useNavigate } from 'react-router-dom';
import {
  Zap, BookOpen, Upload, Brain, Trophy, ChevronRight,
  ArrowUpRight, Activity, Star, Award, Clock,
  CheckCircle2, TrendingUp
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { defaultCourses } from '../store';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const courses = defaultCourses;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-accent font-fira text-[10px] tracking-[0.25em] mb-3">
            <Zap className="w-3.5 h-3.5" /> USER: {user?.name?.toUpperCase() || 'STUDENT'}
          </div>
          <h1 className="flex items-baseline gap-4 flex-wrap">
            <span className="font-syne text-4xl md:text-5xl font-extrabold text-white tracking-tight">OVERVIEW</span>
            <span className="font-dm text-4xl md:text-5xl font-light text-z-muted italic">Dashboard</span>
          </h1>
        </div>
        <div className="flex gap-3">
          <div className="bg-z-panel border border-z-border rounded-2xl px-6 py-3.5 text-center min-w-[130px]">
            <div className="font-space text-[9px] tracking-[0.25em] text-z-muted mb-1">TOTAL LEARNING</div>
            <div className="font-syne text-xl font-bold text-white">{user?.totalStudyTime || '0h 0m'}</div>
          </div>
          <div className="bg-z-panel border border-z-border rounded-2xl px-6 py-3.5 text-center min-w-[130px]">
            <div className="font-space text-[9px] tracking-[0.25em] text-z-muted mb-1">PEER RANK</div>
            <div className="font-syne text-xl font-bold text-accent">#{user?.rank || 0} <span className="text-z-muted text-sm">/ 120</span></div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: Activity, label: 'STREAK', value: '7 days', color: 'text-neon-yellow', bg: 'bg-neon-yellow/[0.04]' },
          { icon: Star, label: 'QUIZZES DONE', value: '24', color: 'text-neon-cyan', bg: 'bg-neon-cyan/[0.04]' },
          { icon: Award, label: 'NOTES UPLOADED', value: '8', color: 'text-neon-purple', bg: 'bg-neon-purple/[0.04]' },
          { icon: Clock, label: 'THIS WEEK', value: '12h 30m', color: 'text-neon-green', bg: 'bg-neon-green/[0.04]' },
        ].map((s, i) => (
          <div key={i} className={`${s.bg} border border-z-border rounded-xl p-4 anim-slide-up`} style={{ animationDelay: `${i * 0.06}s` }}>
            <s.icon className={`w-4 h-4 ${s.color} mb-2`} />
            <div className="font-syne text-lg font-bold text-white">{s.value}</div>
            <div className="font-space text-[8px] tracking-[0.25em] text-z-muted">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Course cards */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {courses.map((course, i) => (
          <div key={course.id}
            className="bg-z-panel border border-z-border rounded-2xl p-6 card-hover transition-all duration-300 group cursor-pointer anim-slide-up"
            style={{ animationDelay: `${i * 0.07}s` }}
            onClick={() => navigate(`/courses/${course.id}`)}>
            <div className="flex items-start justify-between mb-4">
              <div className="font-fira text-[10px] tracking-[0.2em]" style={{ color: course.color }}>{course.code}</div>
              <ArrowUpRight className="w-4 h-4 text-z-muted group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
            <h3 className="font-syne text-[14px] font-bold text-white leading-snug mb-5">{course.title}</h3>
            <div className="flex items-center justify-between mb-2.5">
              <span className="font-space text-[9px] tracking-[0.2em] text-z-muted">{course.progress}% COMPLETION</span>
              <div className="w-2.5 h-2.5 rounded-full anim-glow" style={{ backgroundColor: course.color }} />
            </div>
            <div className="w-full bg-z-card rounded-full h-[4px]">
              <div className="h-[4px] rounded-full transition-all duration-1000" style={{ width: `${course.progress}%`, backgroundColor: course.color }} />
            </div>
            <button onClick={(e) => { e.stopPropagation(); navigate(`/courses/${course.id}`); }}
              className="mt-5 w-full py-2.5 border border-z-border rounded-lg font-instrument text-[12px] tracking-wide text-z-text hover:text-accent hover:border-accent/20 transition-all duration-200">
              RESUME LEARNING
            </button>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { icon: Upload, title: 'UPLOAD NOTES', desc: 'Share with peers', path: '/notes/upload', color: 'text-accent' },
          { icon: Brain, title: 'TAKE QUIZ', desc: 'Test your knowledge', path: '/quizzes', color: 'text-neon-cyan' },
          { icon: Trophy, title: 'LEADERBOARD', desc: 'Check rankings', path: '/leaderboard', color: 'text-neon-purple' },
        ].map((action, i) => (
          <button key={i} onClick={() => navigate(action.path)} className="flex items-center gap-4 bg-z-panel border border-z-border rounded-2xl p-5 hover:border-accent/15 transition-all duration-300 group text-left">
            <div className="w-11 h-11 bg-z-card rounded-xl flex items-center justify-center shrink-0">
              <action.icon className={`w-5 h-5 ${action.color}`} />
            </div>
            <div className="flex-1">
              <div className="font-syne text-sm font-bold text-white">{action.title}</div>
              <div className="font-manrope text-[11px] text-z-muted mt-0.5">{action.desc}</div>
            </div>
            <ChevronRight className="w-4 h-4 text-z-muted group-hover:text-accent transition-colors" />
          </button>
        ))}
      </div>

      {/* Activity */}
      <div className="bg-z-panel border border-z-border rounded-2xl p-6">
        <h2 className="font-syne text-lg font-bold text-white mb-5">RECENT ACTIVITY</h2>
        <div className="space-y-1">
          {[
            { text: 'Completed "Sorting Algorithms" quiz — scored 80%', time: '2h ago', icon: CheckCircle2, color: 'text-neon-green' },
            { text: 'Uploaded notes for CS303 — +25 XP', time: '5h ago', icon: Upload, color: 'text-accent' },
            { text: 'Reached Peer Rank #12', time: '1d ago', icon: TrendingUp, color: 'text-neon-purple' },
            { text: 'Started "Database Management" course', time: '2d ago', icon: BookOpen, color: 'text-neon-cyan' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 py-3.5 border-b border-z-border/40 last:border-0">
              <div className="w-8 h-8 bg-z-card rounded-lg flex items-center justify-center shrink-0">
                <item.icon className={`w-4 h-4 ${item.color}`} />
              </div>
              <span className="font-manrope text-sm text-z-text flex-1">{item.text}</span>
              <span className="font-fira text-[10px] text-z-muted">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
