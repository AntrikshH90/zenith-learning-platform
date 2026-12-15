import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookMarked, Search, Upload, Download, Heart, FileText } from 'lucide-react';
import { type Note, defaultCourses, defaultNotes, loadFromStorage } from '../store';

export default function NotesPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [notes, setNotes] = useState<Note[]>(() => {
    const custom = loadFromStorage<Note[]>('zenith_custom_notes', []);
    return [...defaultNotes, ...custom];
  });

  const filtered = notes.filter(n => {
    const ms = n.title.toLowerCase().includes(search.toLowerCase());
    const mc = courseFilter === 'all' || n.courseId === courseFilter;
    return ms && mc;
  });

  const handleLike = (id: string) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, likes: n.liked ? n.likes - 1 : n.likes + 1, liked: !n.liked } : n));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-neon-purple font-fira text-[10px] tracking-[0.25em] mb-3"><BookMarked className="w-3.5 h-3.5" /> KNOWLEDGE BASE</div>
          <h1 className="flex items-baseline gap-4 flex-wrap">
            <span className="font-syne text-4xl font-extrabold text-white tracking-tight">NOTES</span>
            <span className="font-dm text-4xl font-light text-z-muted italic">Library</span>
          </h1>
        </div>
        <button onClick={() => navigate('/notes/upload')} className="flex items-center gap-2 bg-accent hover:bg-accent-dark text-black font-manrope font-bold text-[13px] px-6 py-3 rounded-xl transition-all hover:shadow-[0_0_25px_rgba(249,115,22,0.15)]">
          <Upload className="w-4 h-4" /> UPLOAD NOTES
        </button>
      </div>
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-z-muted" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search notes..." className="w-full bg-z-panel border border-z-border rounded-xl pl-10 pr-4 py-2.5 text-z-light font-dm text-sm focus:outline-none focus:border-accent/30 transition-all" />
        </div>
        <select value={courseFilter} onChange={e => setCourseFilter(e.target.value)} className="bg-z-panel border border-z-border rounded-xl px-4 py-2.5 text-z-light font-instrument text-[13px] focus:outline-none focus:border-accent/30 appearance-none cursor-pointer">
          <option value="all">ALL COURSES</option>
          {defaultCourses.map(c => <option key={c.id} value={c.id}>{c.code} — {c.title}</option>)}
        </select>
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((note, i) => (
          <div key={note.id} className="bg-z-panel border border-z-border rounded-2xl p-6 card-hover transition-all duration-300 anim-slide-up" style={{ animationDelay: `${i * 0.04}s` }}>
            <div className="flex items-start justify-between mb-3">
              <span className="font-fira text-[9px] tracking-[0.2em] text-accent">{note.courseCode}</span>
              <span className="font-fira text-[8px] text-z-muted bg-z-card px-2 py-0.5 rounded-md">{note.fileType}</span>
            </div>
            <h3 className="font-syne text-[13px] font-bold text-white leading-snug mb-2">{note.title}</h3>
            <p className="font-manrope text-[12px] text-z-muted mb-4 line-clamp-2 leading-relaxed">{note.content}</p>
            <div className="flex items-center justify-between pt-4 border-t border-z-border/40">
              <div>
                <div className="font-dm text-[11px] text-z-text">{note.uploadedBy}</div>
                <div className="font-fira text-[9px] text-z-muted">{note.uploadedAt}</div>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-1 text-z-muted hover:text-neon-cyan transition-colors">
                  <Download className="w-3.5 h-3.5" /><span className="font-fira text-[10px]">{note.downloads}</span>
                </button>
                <button onClick={() => handleLike(note.id)} className={`flex items-center gap-1 transition-colors ${note.liked ? 'text-neon-red' : 'text-z-muted hover:text-neon-red'}`}>
                  <Heart className={`w-3.5 h-3.5 ${note.liked ? 'fill-current' : ''}`} /><span className="font-fira text-[10px]">{note.likes}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {filtered.length === 0 && <div className="text-center py-20"><FileText className="w-12 h-12 text-z-muted mx-auto mb-4" /><p className="font-space text-sm text-z-muted tracking-[0.15em]">NO NOTES FOUND</p></div>}
    </div>
  );
}
