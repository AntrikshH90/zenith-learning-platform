import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, ChevronLeft, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { type Note, defaultCourses, loadFromStorage, saveToStorage } from '../store';

export default function UploadNotePage() {
  const navigate = useNavigate();
  const { user, addXP } = useAuth();
  const [title, setTitle] = useState('');
  const [courseId, setCourseId] = useState('');
  const [content, setContent] = useState('');
  const [fileType, setFileType] = useState('PDF');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !courseId || !content) return;
    const course = defaultCourses.find(c => c.id === courseId);
    const newNote: Note = {
      id: crypto.randomUUID(), title: title.toUpperCase(), courseId, courseCode: course?.code || '', content,
      uploadedBy: user?.name || 'Anonymous', uploadedAt: new Date().toISOString().split('T')[0],
      fileType, downloads: 0, likes: 0
    };
    const existing = loadFromStorage<Note[]>('zenith_custom_notes', []);
    existing.push(newNote);
    saveToStorage('zenith_custom_notes', existing);
    addXP(25);
    setSuccess(true);
    setTimeout(() => navigate('/notes'), 1500);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <button onClick={() => navigate('/notes')} className="flex items-center gap-2 text-z-muted hover:text-accent font-space text-[11px] tracking-[0.15em] transition-colors"><ChevronLeft className="w-4 h-4" /> BACK TO LIBRARY</button>
      <div>
        <div className="inline-flex items-center gap-2 text-accent font-fira text-[10px] tracking-[0.25em] mb-3"><Upload className="w-3.5 h-3.5" /> CONTRIBUTE</div>
        <h1 className="font-syne text-3xl font-extrabold text-white tracking-tight">UPLOAD NOTES</h1>
        <p className="font-manrope text-sm text-z-muted mt-2">Share your notes and earn <span className="text-accent font-medium">+25 XP</span></p>
      </div>
      {success ? (
        <div className="bg-neon-green/[0.05] border border-neon-green/15 rounded-2xl p-10 text-center">
          <CheckCircle2 className="w-14 h-14 text-neon-green mx-auto mb-4" />
          <h2 className="font-syne text-xl font-bold text-white mb-2">UPLOAD SUCCESSFUL!</h2>
          <p className="font-manrope text-sm text-z-muted">+25 XP earned. Redirecting...</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-z-panel border border-z-border rounded-2xl p-8 space-y-6">
          <div>
            <label className="font-space text-[10px] tracking-[0.25em] text-z-muted uppercase block mb-2.5">TITLE</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-z-card border border-z-border rounded-xl px-4 py-3.5 text-z-light font-dm text-sm focus:outline-none focus:border-accent/30 transition-all" placeholder="e.g., Binary Search Trees Guide" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-space text-[10px] tracking-[0.25em] text-z-muted uppercase block mb-2.5">COURSE</label>
              <select value={courseId} onChange={e => setCourseId(e.target.value)} className="w-full bg-z-card border border-z-border rounded-xl px-4 py-3.5 text-z-light font-instrument text-[13px] focus:outline-none focus:border-accent/30 appearance-none cursor-pointer">
                <option value="">Select course</option>
                {defaultCourses.map(c => <option key={c.id} value={c.id}>{c.code}</option>)}
              </select>
            </div>
            <div>
              <label className="font-space text-[10px] tracking-[0.25em] text-z-muted uppercase block mb-2.5">TYPE</label>
              <select value={fileType} onChange={e => setFileType(e.target.value)} className="w-full bg-z-card border border-z-border rounded-xl px-4 py-3.5 text-z-light font-instrument text-[13px] focus:outline-none focus:border-accent/30 appearance-none cursor-pointer">
                <option>PDF</option><option>DOCX</option><option>PPT</option><option>TXT</option>
              </select>
            </div>
          </div>
          <div>
            <label className="font-space text-[10px] tracking-[0.25em] text-z-muted uppercase block mb-2.5">CONTENT / DESCRIPTION</label>
            <textarea value={content} onChange={e => setContent(e.target.value)} rows={6} className="w-full bg-z-card border border-z-border rounded-xl px-4 py-3.5 text-z-light font-dm text-sm focus:outline-none focus:border-accent/30 transition-all resize-none" placeholder="Describe the content of your notes..." />
          </div>
          <div className="border-2 border-dashed border-z-border rounded-2xl p-10 text-center hover:border-accent/20 transition-colors cursor-pointer group">
            <Upload className="w-10 h-10 text-z-muted mx-auto mb-3 group-hover:text-accent transition-colors" />
            <p className="font-space text-[11px] text-z-muted tracking-[0.15em]">DRAG & DROP YOUR FILE HERE</p>
            <p className="font-manrope text-[11px] text-z-muted mt-1.5">or click to browse (demo mode)</p>
          </div>
          <button type="submit" className="w-full bg-accent hover:bg-accent-dark text-black font-manrope font-bold tracking-wide py-3.5 rounded-xl transition-all text-sm hover:shadow-[0_0_25px_rgba(249,115,22,0.15)]">UPLOAD & EARN 25 XP</button>
        </form>
      )}
    </div>
  );
}
