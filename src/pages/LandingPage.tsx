import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, FileText, Brain, TrendingUp, Sparkles, ArrowRight,
  Code2, GraduationCap
} from 'lucide-react';
import { ZenithLogoMark } from '../ZenithLogo';

export default function LandingPage() {
  const navigate = useNavigate();
  const [heroVisible, setHeroVisible] = useState(false);
  useEffect(() => { setTimeout(() => setHeroVisible(true), 100); }, []);

  return (
    <div className="min-h-screen bg-z-black relative overflow-hidden">
      <div className="absolute inset-0 hex-grid-bg opacity-20" />
      <div className="absolute top-0 left-1/3 w-[700px] h-[700px] bg-accent/[0.03] rounded-full blur-[180px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-neon-cyan/[0.02] rounded-full blur-[140px]" />
      <div className="absolute top-1/2 right-1/3 w-[400px] h-[400px] bg-neon-purple/[0.02] rounded-full blur-[120px]" />

      {[...Array(6)].map((_, i) => (
        <div key={i} className="absolute rounded-full anim-float" style={{
          width: 3 + Math.random() * 3, height: 3 + Math.random() * 3,
          background: ['#f97316', '#22d3ee', '#a78bfa', '#34d399', '#f472b6', '#fbbf24'][i],
          left: `${15 + i * 15}%`, top: `${25 + (i % 3) * 20}%`,
          animationDelay: `${i * 0.7}s`, opacity: 0.5,
        }} />
      ))}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/15 to-transparent" style={{ animation: 'scan 8s linear infinite' }} />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <ZenithLogoMark size={32} glow />
          <span className="font-syne text-lg font-bold tracking-[0.2em] text-white">ZENITH</span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-instrument text-[13px] tracking-wide text-z-muted">
          <button className="hover:text-accent transition-colors duration-300">Features</button>
          <button className="hover:text-accent transition-colors duration-300">Curriculum</button>
          <button className="hover:text-accent transition-colors duration-300">About</button>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/login')} className="font-manrope text-[13px] font-medium text-z-text hover:text-accent transition-colors px-4 py-2.5">
            Sign In
          </button>
          <button onClick={() => navigate('/register')} className="font-manrope text-[13px] font-semibold bg-accent hover:bg-accent-dark text-black px-6 py-2.5 rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.25)]">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-16 md:pt-28 pb-32">
        <div className="flex flex-col lg:flex-row items-center gap-16" style={{
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.16,1,0.3,1)',
        }}>
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 text-accent font-fira text-[10px] tracking-[0.3em] uppercase bg-accent/[0.06] border border-accent/15 px-4 py-2 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              <span>APEX INTELLIGENCE PROJECT</span>
            </div>

            <h1 className="space-y-2">
              <span className="block font-syne text-5xl md:text-7xl font-extrabold text-white leading-[1.05] tracking-tight">
                REACH THE
              </span>
              <span className="block font-bebas text-7xl md:text-[120px] text-accent leading-[0.8] tracking-[0.04em] text-glow-orange">
                PEAK
              </span>
              <span className="block font-dm text-3xl md:text-5xl font-light text-z-muted leading-[1.2] italic">
                of Knowledge
              </span>
            </h1>

            <p className="font-manrope text-z-text text-base md:text-[17px] max-w-lg leading-relaxed">
              Your college-style learning hub. Practice quizzes, share notes, and master concepts — all designed to match your curriculum.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <button onClick={() => navigate('/register')} className="group flex items-center gap-3 bg-accent hover:bg-accent-dark text-black font-manrope font-bold text-sm px-8 py-4 rounded-2xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(249,115,22,0.25)]">
                START LEARNING <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="flex items-center gap-3 border border-z-border hover:border-accent/30 text-z-text font-manrope font-medium text-sm px-8 py-4 rounded-2xl transition-all duration-300">
                EXPLORE
              </button>
            </div>
          </div>

          {/* Stats cards */}
          <div className="flex-1 grid grid-cols-2 gap-4 max-w-md w-full">
            {[
              { icon: Users, value: '1,200+', label: 'ACTIVE STUDENTS', color: 'text-accent', bg: 'bg-accent/[0.05]', border: 'border-accent/10' },
              { icon: FileText, value: '5,000+', label: 'NOTES SHARED', color: 'text-neon-cyan', bg: 'bg-neon-cyan/[0.05]', border: 'border-neon-cyan/10' },
              { icon: Brain, value: '800+', label: 'QUIZZES TAKEN', color: 'text-neon-purple', bg: 'bg-neon-purple/[0.05]', border: 'border-neon-purple/10' },
              { icon: TrendingUp, value: '98%', label: 'POSITIVE FEEDBACK', color: 'text-neon-green', bg: 'bg-neon-green/[0.05]', border: 'border-neon-green/10' },
            ].map((stat, i) => (
              <div key={i} className={`${stat.bg} border ${stat.border} rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 anim-slide-up`} style={{ animationDelay: `${0.2 + i * 0.12}s` }}>
                <stat.icon className={`w-5 h-5 ${stat.color} mb-4`} />
                <div className="font-syne text-2xl font-bold text-white">{stat.value}</div>
                <div className="font-space text-[9px] tracking-[0.2em] text-z-muted mt-1.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pb-24">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { icon: GraduationCap, title: 'College-Style Content', desc: 'Notes & quizzes designed to match your actual curriculum and exam patterns.', color: 'text-accent' },
            { icon: Brain, title: 'Smart Quizzes', desc: 'Timed MCQs with explanations. Track progress and compete with peers.', color: 'text-neon-cyan' },
            { icon: Code2, title: 'Practice Arena', desc: 'Hands-on problems for DSA, SQL, OS & Networks with hints and solutions.', color: 'text-neon-purple' },
          ].map((f, i) => (
            <div key={i} className="bg-z-panel/50 border border-z-border rounded-2xl p-8 card-hover transition-all duration-300 anim-slide-up" style={{ animationDelay: `${0.6 + i * 0.12}s` }}>
              <div className={`w-12 h-12 rounded-xl bg-z-card flex items-center justify-center mb-5 ${f.color}`}>
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="font-syne text-lg font-bold text-white mb-3">{f.title}</h3>
              <p className="font-manrope text-sm text-z-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/15 to-transparent" />
    </div>
  );
}
