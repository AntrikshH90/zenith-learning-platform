import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Timer, ChevronLeft, ChevronRight, CheckCircle2, XCircle,
  Trophy, Target, AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { type QuizResult, defaultQuizzes, loadFromStorage, saveToStorage } from '../store';

export default function TakeQuizPage() {
  const navigate = useNavigate();
  const { id: quizId } = useParams();
  const { addXP } = useAuth();
  const quiz = defaultQuizzes.find(q => q.id === quizId) || defaultQuizzes[0];
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(quiz.questions.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimit * 60);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { clearInterval(timer); handleFinish(); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  const handleSelect = (idx: number) => { const na = [...answers]; na[current] = idx; setAnswers([...na]); };

  const handleFinish = () => {
    const sc = answers.reduce((acc: number, ans, idx) => acc + (ans !== null && ans === quiz.questions[idx].correctAnswer ? 1 : 0), 0);
    const result: QuizResult = {
      quizId: quiz.id, score: sc, total: quiz.questions.length,
      timeTaken: quiz.timeLimit * 60 - timeLeft, date: new Date().toISOString().split('T')[0],
      answers: answers.map(a => a ?? -1)
    };
    const results = loadFromStorage<QuizResult[]>('zenith_quiz_results', []);
    results.push(result);
    saveToStorage('zenith_quiz_results', results);
    addXP(sc * 10);
    setFinished(true);
  };

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  if (finished) {
    const score = answers.reduce((acc: number, ans, idx) => acc + (ans !== null && ans !== undefined && ans === quiz.questions[idx].correctAnswer ? 1 : 0), 0);
    const pct = Math.round((score / quiz.questions.length) * 100);
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="bg-z-panel border border-z-border rounded-2xl p-10 text-center">
          <div className={`w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-6 ${pct >= 70 ? 'bg-neon-green/[0.06] border border-neon-green/15' : pct >= 40 ? 'bg-neon-yellow/[0.06] border border-neon-yellow/15' : 'bg-neon-red/[0.06] border border-neon-red/15'}`}>
            {pct >= 70 ? <Trophy className="w-12 h-12 text-neon-green" /> : pct >= 40 ? <Target className="w-12 h-12 text-neon-yellow" /> : <AlertCircle className="w-12 h-12 text-neon-red" />}
          </div>
          <h1 className="font-syne text-3xl font-extrabold text-white mb-3">QUIZ COMPLETE</h1>
          <div className="font-bebas text-7xl text-accent text-glow-orange my-4">{pct}%</div>
          <p className="font-space text-sm text-z-muted tracking-[0.15em]">{score} / {quiz.questions.length} CORRECT</p>
          <p className="font-manrope text-sm text-neon-green mt-2 font-medium">+{score * 10} XP EARNED</p>
        </div>
        <div className="space-y-4">
          <h2 className="font-syne text-lg font-bold text-white">REVIEW ANSWERS</h2>
          {quiz.questions.map((q, idx) => {
            const ua = answers[idx];
            const correct = ua !== null && ua !== undefined && ua === q.correctAnswer;
            const hasAnswer = ua !== null && ua !== undefined && ua >= 0;
            return (
              <div key={q.id} className={`bg-z-panel border rounded-2xl p-5 ${correct ? 'border-neon-green/15' : 'border-neon-red/15'}`}>
                <div className="flex items-start gap-3 mb-2">
                  {correct ? <CheckCircle2 className="w-5 h-5 text-neon-green mt-0.5 shrink-0" /> : <XCircle className="w-5 h-5 text-neon-red mt-0.5 shrink-0" />}
                  <div className="flex-1">
                    <p className="font-dm text-sm text-white"><span className="font-fira text-[10px] text-z-muted mr-2">Q{idx + 1}.</span>{q.question}</p>
                    <div className="mt-3 space-y-1.5">
                      {q.options.map((optText, optIdx) => {
                        const isUserPick = hasAnswer && ua === optIdx;
                        const isCorrectOpt = optIdx === q.correctAnswer;
                        let optClass = 'bg-z-card/50 border-z-border/30 text-z-muted';
                        if (isCorrectOpt) optClass = 'bg-neon-green/[0.06] border-neon-green/20 text-neon-green';
                        else if (isUserPick && !isCorrectOpt) optClass = 'bg-neon-red/[0.06] border-neon-red/20 text-neon-red';
                        return (
                          <div key={optIdx} className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-[12px] font-dm ${optClass}`}>
                            <span className="font-fira text-[10px] font-bold w-5">{String.fromCharCode(65 + optIdx)}.</span>
                            <span className="flex-1">{optText}</span>
                            {isUserPick && <span className="font-space text-[8px] tracking-[0.2em] uppercase">{isCorrectOpt ? '✓ YOUR ANSWER' : '✗ YOUR ANSWER'}</span>}
                            {isCorrectOpt && !isUserPick && <span className="font-space text-[8px] tracking-[0.2em] uppercase">✓ CORRECT</span>}
                          </div>
                        );
                      })}
                    </div>
                    {!hasAnswer && <p className="font-dm text-[12px] text-neon-red/60 mt-2 italic">No answer selected</p>}
                    <p className="font-manrope text-[11px] text-z-muted mt-3 italic leading-relaxed border-t border-z-border/20 pt-2">{q.explanation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate('/quizzes')} className="flex-1 py-3 border border-z-border rounded-xl font-instrument text-[12px] tracking-wide text-z-text hover:text-accent hover:border-accent/20 transition-all">BACK TO QUIZZES</button>
          <button onClick={() => { setCurrent(0); setAnswers(new Array(quiz.questions.length).fill(null)); setTimeLeft(quiz.timeLimit * 60); setFinished(false); }} className="flex-1 py-3 bg-accent hover:bg-accent-dark text-black rounded-xl font-manrope font-bold text-[13px] transition-all">RETRY</button>
        </div>
      </div>
    );
  }

  const question = quiz.questions[current];
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="font-fira text-[10px] tracking-[0.2em] text-accent">{quiz.courseCode}</span>
          <h1 className="font-syne text-lg font-bold text-white">{quiz.title}</h1>
        </div>
        <div className={`flex items-center gap-2 bg-z-panel border rounded-full px-5 py-2.5 ${timeLeft < 60 ? 'border-neon-red/30 text-neon-red' : 'border-z-border text-white'}`}>
          <Timer className="w-4 h-4" />
          <span className="font-fira text-sm font-bold">{formatTime(timeLeft)}</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="font-space text-[10px] tracking-[0.15em] text-z-muted">{current + 1}/{quiz.questions.length}</span>
        <div className="flex-1 bg-z-card rounded-full h-1.5">
          <div className="bg-accent h-1.5 rounded-full transition-all duration-300" style={{ width: `${((current + 1) / quiz.questions.length) * 100}%` }} />
        </div>
      </div>
      <div className="bg-z-panel border border-z-border rounded-2xl p-8">
        <h2 className="font-dm text-lg text-white mb-6 leading-relaxed">{question.question}</h2>
        <div className="space-y-3">
          {question.options.map((opt, idx) => (
            <button key={idx} onClick={() => handleSelect(idx)}
               className={`w-full text-left px-5 py-4 rounded-xl border font-dm text-sm transition-all duration-200 ${answers[current] !== null && answers[current] === idx ? 'bg-accent/[0.08] border-accent/40 text-accent shadow-[0_0_15px_rgba(249,115,22,0.08)]' : 'bg-z-card border-z-border text-z-text hover:border-accent/15 hover:bg-z-card/80'}`}>
              <span className={`font-fira text-[11px] font-bold mr-3 inline-flex items-center justify-center w-6 h-6 rounded-md ${answers[current] !== null && answers[current] === idx ? 'bg-accent/20 text-accent' : 'bg-z-border/30 text-z-muted'}`}>{String.fromCharCode(65 + idx)}</span>
              {opt}
            </button>
          ))}
        </div>
      </div>
      <div className="flex justify-between">
        <button onClick={() => setCurrent(Math.max(0, current - 1))} disabled={current === 0}
          className="flex items-center gap-2 px-5 py-3 border border-z-border rounded-xl font-instrument text-[12px] tracking-wide text-z-text hover:border-accent/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed">
          <ChevronLeft className="w-4 h-4" /> PREVIOUS
        </button>
        {current === quiz.questions.length - 1 ? (
          <button onClick={handleFinish} className="flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-dark text-black rounded-xl font-manrope font-bold text-[13px] transition-all">FINISH QUIZ <CheckCircle2 className="w-4 h-4" /></button>
        ) : (
          <button onClick={() => setCurrent(Math.min(quiz.questions.length - 1, current + 1))}
            className="flex items-center gap-2 px-5 py-3 bg-accent/[0.06] border border-accent/15 rounded-xl font-instrument text-[12px] tracking-wide text-accent hover:bg-accent/[0.12] transition-all">
            NEXT <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
      <div className="flex justify-center gap-2 flex-wrap">
        {quiz.questions.map((_, idx) => (
          <button key={idx} onClick={() => setCurrent(idx)}
            className={`w-8 h-8 rounded-lg font-fira text-[11px] font-bold transition-all ${idx === current ? 'bg-accent text-black' : answers[idx] !== null ? 'bg-accent/[0.12] text-accent border border-accent/20' : 'bg-z-card text-z-muted border border-z-border'}`}>
            {idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
