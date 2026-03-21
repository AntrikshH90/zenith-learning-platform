import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain } from 'lucide-react';
import { defaultCourses, defaultQuizzes } from '../store';

export default function QuizzesPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [diffFilter, setDiffFilter] = useState('all');
  const filtered = defaultQuizzes.filter(q => {
    const mc = filter === 'all' || q.courseId === filter;
    const md = diffFilter === 'all' || q.difficulty.toLowerCase() === diffFilter;
    return mc && md;
  });

  return (
    <div className="space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 text-neon-cyan font-fira text-[10px] tracking-[0.25em] mb-3"><Brain className="w-3.5 h-3.5" /> KNOWLEDGE TEST</div>
        <h1 className="flex items-baseline gap-4 flex-wrap">
          <span className="font-syne text-4xl font-extrabold text-white tracking-tight">QUIZ</span>
          <span className="font-dm text-4xl font-light text-z-muted italic">Arena</span>
        </h1>
      </div>
      <div className="flex flex-wrap gap-3">
        <select value={filter} onChange={e => setFilter(e.target.value)} className="bg-z-panel border border-z-border rounded-xl px-4 py-2.5 text-z-light font-instrument text-[13px] focus:outline-none focus:border-accent/30 appearance-none cursor-pointer">
          <option value="all">ALL COURSES</option>
          {defaultCourses.map(c => <option key={c.id} value={c.id}>{c.code}</option>)}
        </select>
        <div className="flex gap-2">
          {['all', 'easy', 'medium', 'hard'].map(d => (
            <button key={d} onClick={() => setDiffFilter(d)}
              className={`font-instrument text-[12px] tracking-wide uppercase px-4 py-2.5 rounded-xl border transition-all duration-200 ${diffFilter === d ? 'bg-accent/[0.06] border-accent/15 text-accent' : 'border-z-border text-z-muted hover:border-accent/10 hover:text-z-text'}`}>
              {d}
            </button>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((quiz, i) => (
          <div key={quiz.id} className="bg-z-panel border border-z-border rounded-2xl overflow-hidden card-hover transition-all duration-300 anim-slide-up" style={{ animationDelay: `${i * 0.07}s` }}>
            <div className={`h-1 ${quiz.difficulty === 'Easy' ? 'bg-neon-green' : quiz.difficulty === 'Medium' ? 'bg-neon-yellow' : 'bg-neon-red'}`} />
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <span className="font-fira text-[9px] tracking-[0.2em] text-accent">{quiz.courseCode}</span>
                <span className={`font-space text-[9px] tracking-[0.12em] px-2.5 py-1 rounded-md ${quiz.difficulty === 'Easy' ? 'bg-neon-green/[0.06] text-neon-green' : quiz.difficulty === 'Medium' ? 'bg-neon-yellow/[0.06] text-neon-yellow' : 'bg-neon-red/[0.06] text-neon-red'}`}>{quiz.difficulty.toUpperCase()}</span>
              </div>
              <h3 className="font-syne text-[14px] font-bold text-white leading-snug mb-4">{quiz.title}</h3>
              <div className="grid grid-cols-3 gap-2 mb-5">
                {[
                  { v: quiz.questions.length, l: 'QUESTIONS' },
                  { v: `${quiz.timeLimit}m`, l: 'TIME' },
                  { v: `${quiz.avgScore}%`, l: 'AVG' },
                ].map((stat, si) => (
                  <div key={si} className="text-center bg-z-card rounded-lg py-2">
                    <div className="font-syne text-sm font-bold text-white">{stat.v}</div>
                    <div className="font-space text-[7px] tracking-[0.2em] text-z-muted">{stat.l}</div>
                  </div>
                ))}
              </div>
              <button onClick={() => navigate(`/quizzes/${quiz.id}`)} className="w-full py-3 bg-accent/[0.06] border border-accent/15 rounded-xl font-instrument text-[12px] tracking-wide text-accent hover:bg-accent/[0.12] transition-all">START QUIZ</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
