import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, FileText, Brain, Plus, Download, Heart } from 'lucide-react';
import { defaultCourses, defaultNotes, defaultQuizzes } from '../store';

export default function CourseDetailPage() {
  const navigate = useNavigate();
  const { id: courseId } = useParams();
  const course = defaultCourses.find(c => c.id === courseId) || defaultCourses[0];
  const courseNotes = defaultNotes.filter(n => n.courseId === course.id);
  const courseQuizzes = defaultQuizzes.filter(q => q.courseId === course.id);

  return (
    <div className="space-y-8">
      <button onClick={() => navigate('/courses')} className="flex items-center gap-2 text-z-muted hover:text-accent font-space text-[11px] tracking-[0.15em] transition-colors"><ChevronLeft className="w-4 h-4" /> BACK TO COURSES</button>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="font-fira text-sm tracking-[0.2em] mb-2" style={{ color: course.color }}>{course.code}</div>
          <h1 className="font-syne text-3xl font-extrabold text-white tracking-tight">{course.title}</h1>
        </div>
        <div className="bg-z-panel border border-z-border rounded-2xl px-6 py-3 text-center">
          <div className="font-syne text-2xl font-bold text-white">{course.progress}%</div>
          <div className="font-space text-[8px] tracking-[0.25em] text-z-muted">PROGRESS</div>
        </div>
      </div>
      <div className="w-full bg-z-card rounded-full h-2">
        <div className="h-2 rounded-full transition-all" style={{ width: `${course.progress}%`, backgroundColor: course.color }} />
      </div>

      {/* Notes */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-syne text-lg font-bold text-white">NOTES</h2>
          <button onClick={() => navigate('/notes/upload')} className="flex items-center gap-2 text-accent hover:text-accent-light font-instrument text-[12px] tracking-wide transition-colors"><Plus className="w-4 h-4" /> UPLOAD</button>
        </div>
        {courseNotes.length === 0 ? (
          <div className="bg-z-panel border border-z-border rounded-2xl p-10 text-center"><FileText className="w-8 h-8 text-z-muted mx-auto mb-3" /><p className="font-space text-[11px] text-z-muted tracking-[0.15em]">NO NOTES YET</p></div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {courseNotes.map(note => (
              <div key={note.id} className="bg-z-panel border border-z-border rounded-2xl p-5 card-hover transition-all duration-300">
                <div className="flex items-start justify-between mb-3">
                  <FileText className="w-4 h-4 text-accent mt-0.5" />
                  <span className="font-fira text-[9px] text-z-muted bg-z-card px-2 py-0.5 rounded-md">{note.fileType}</span>
                </div>
                <h3 className="font-syne text-[13px] font-bold text-white mb-2">{note.title}</h3>
                <p className="font-manrope text-[12px] text-z-muted mb-4 line-clamp-2 leading-relaxed">{note.content}</p>
                <div className="flex items-center justify-between text-z-muted">
                  <span className="font-dm text-[11px]">{note.uploadedBy}</span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 text-[11px]"><Download className="w-3 h-3" />{note.downloads}</span>
                    <span className="flex items-center gap-1 text-[11px]"><Heart className="w-3 h-3" />{note.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quizzes */}
      <div>
        <h2 className="font-syne text-lg font-bold text-white mb-5">QUIZZES</h2>
        {courseQuizzes.length === 0 ? (
          <div className="bg-z-panel border border-z-border rounded-2xl p-10 text-center"><Brain className="w-8 h-8 text-z-muted mx-auto mb-3" /><p className="font-space text-[11px] text-z-muted tracking-[0.15em]">NO QUIZZES YET</p></div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {courseQuizzes.map(quiz => (
              <div key={quiz.id} className="bg-z-panel border border-z-border rounded-2xl p-5 card-hover transition-all duration-300">
                <div className="flex items-start justify-between mb-3">
                  <span className={`font-space text-[9px] tracking-[0.15em] px-2.5 py-1 rounded-md ${quiz.difficulty === 'Easy' ? 'bg-neon-green/[0.06] text-neon-green' : quiz.difficulty === 'Medium' ? 'bg-neon-yellow/[0.06] text-neon-yellow' : 'bg-neon-red/[0.06] text-neon-red'}`}>{quiz.difficulty.toUpperCase()}</span>
                  <span className="font-fira text-[11px] text-z-muted">{quiz.timeLimit}min</span>
                </div>
                <h3 className="font-syne text-[13px] font-bold text-white mb-3">{quiz.title}</h3>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-manrope text-[11px] text-z-muted">{quiz.questions.length} questions</span>
                  <span className="font-manrope text-[11px] text-z-muted">Avg: {quiz.avgScore}%</span>
                </div>
                <button onClick={() => navigate(`/quizzes/${quiz.id}`)} className="w-full py-2.5 border border-accent/20 rounded-xl font-instrument text-[12px] tracking-wide text-accent hover:bg-accent/[0.04] transition-all">START QUIZ</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
