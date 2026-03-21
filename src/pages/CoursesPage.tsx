import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Search, ArrowUpRight } from 'lucide-react';
import { defaultCourses } from '../store';

export default function CoursesPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const filtered = defaultCourses.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) || c.code.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-neon-cyan font-fira text-[10px] tracking-[0.25em] mb-3"><BookOpen className="w-3.5 h-3.5" /> CURRICULUM</div>
          <h1 className="flex items-baseline gap-4 flex-wrap">
            <span className="font-syne text-4xl font-extrabold text-white tracking-tight">ALL</span>
            <span className="font-dm text-4xl font-light text-z-muted italic">Courses</span>
          </h1>
        </div>
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-z-muted" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses..." className="bg-z-panel border border-z-border rounded-xl pl-10 pr-4 py-2.5 text-z-light font-dm text-sm focus:outline-none focus:border-accent/30 transition-all w-64" />
        </div>
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((course, i) => (
          <div key={course.id} onClick={() => navigate(`/courses/${course.id}`)}
            className="bg-z-panel border border-z-border rounded-2xl overflow-hidden card-hover transition-all duration-300 group cursor-pointer anim-slide-up" style={{ animationDelay: `${i * 0.07}s` }}>
            <div className="h-1" style={{ background: `linear-gradient(to right, ${course.color}, transparent)` }} />
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="font-fira text-[10px] tracking-[0.2em]" style={{ color: course.color }}>{course.code}</div>
                <ArrowUpRight className="w-4 h-4 text-z-muted group-hover:text-accent transition-colors" />
              </div>
              <h3 className="font-syne text-[14px] font-bold text-white leading-snug mb-5">{course.title}</h3>
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-z-card rounded-xl p-3 text-center">
                  <div className="font-syne text-lg font-bold text-white">{course.totalNotes}</div>
                  <div className="font-space text-[8px] tracking-[0.25em] text-z-muted">NOTES</div>
                </div>
                <div className="bg-z-card rounded-xl p-3 text-center">
                  <div className="font-syne text-lg font-bold text-white">{course.totalQuizzes}</div>
                  <div className="font-space text-[8px] tracking-[0.25em] text-z-muted">QUIZZES</div>
                </div>
              </div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="font-space text-[9px] tracking-[0.2em] text-z-muted">{course.progress}% COMPLETE</span>
              </div>
              <div className="w-full bg-z-card rounded-full h-[4px]">
                <div className="h-[4px] rounded-full transition-all" style={{ width: `${course.progress}%`, backgroundColor: course.color }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
