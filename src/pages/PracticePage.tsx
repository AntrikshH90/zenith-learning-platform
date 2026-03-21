import { useState } from 'react';
import { Code2, ChevronLeft, ArrowRight, Sparkles } from 'lucide-react';

export default function PracticePage() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [answer, setAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);

  const problems = [
    { id: 'p1', topic: 'DSA', title: 'REVERSE A LINKED LIST', difficulty: 'Medium', description: 'Write a function to reverse a singly linked list. Return the new head.', hint: 'Use three pointers: prev, current, next. Iterate and reverse links.', solution: 'function reverseList(head) {\n  let prev = null;\n  let current = head;\n  while (current) {\n    let next = current.next;\n    current.next = prev;\n    prev = current;\n    current = next;\n  }\n  return prev;\n}' },
    { id: 'p2', topic: 'SQL', title: 'FIND DUPLICATE EMAILS', difficulty: 'Easy', description: 'Write a SQL query to find all duplicate emails in a table "Person" with columns (Id, Email).', hint: 'Use GROUP BY with HAVING clause.', solution: 'SELECT Email\nFROM Person\nGROUP BY Email\nHAVING COUNT(*) > 1;' },
    { id: 'p3', topic: 'OS', title: "BANKER'S ALGORITHM", difficulty: 'Hard', description: "Given processes P0-P3, resources A(3), B(3), C(2). Determine the safe sequence using Banker's Algorithm.", hint: 'Calculate Need = Max - Allocation. Then find a process whose Need ≤ Available.', solution: 'Available: (3,3,2)\nNeed: P0(7,4,3), P1(1,2,2)\nSafe: P1 → P3 → P0 → P2' },
    { id: 'p4', topic: 'Networks', title: 'SUBNET CALCULATION', difficulty: 'Medium', description: 'Given IP 192.168.1.0/26, calculate subnets, hosts per subnet, and first 3 ranges.', hint: '/26 = 26 bits for network, 6 bits for host. 2^6 = 64.', solution: 'Subnet mask: 255.255.255.192\nHosts: 62\n1: .0-.63\n2: .64-.127\n3: .128-.191' },
  ];

  const selected = problems.find(p => p.id === selectedTopic);

  return (
    <div className="space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 text-neon-green font-fira text-[10px] tracking-[0.25em] mb-3"><Code2 className="w-3.5 h-3.5" /> SIMULATOR</div>
        <h1 className="flex items-baseline gap-4 flex-wrap">
          <span className="font-syne text-4xl font-extrabold text-white tracking-tight">PRACTICE</span>
          <span className="font-dm text-4xl font-light text-z-muted italic">Arena</span>
        </h1>
        <p className="font-manrope text-sm text-z-muted mt-2">Sharpen your skills with college-style problems</p>
      </div>
      {!selected ? (
        <div className="grid md:grid-cols-2 gap-4">
          {problems.map((prob, i) => (
            <button key={prob.id} onClick={() => setSelectedTopic(prob.id)}
              className="bg-z-panel border border-z-border rounded-2xl p-6 text-left card-hover transition-all duration-300 group anim-slide-up" style={{ animationDelay: `${i * 0.07}s` }}>
              <div className="flex items-start justify-between mb-3">
                <span className="font-fira text-[9px] tracking-[0.2em] text-accent">{prob.topic.toUpperCase()}</span>
                <span className={`font-space text-[9px] tracking-[0.12em] px-2.5 py-1 rounded-md ${prob.difficulty === 'Easy' ? 'bg-neon-green/[0.06] text-neon-green' : prob.difficulty === 'Medium' ? 'bg-neon-yellow/[0.06] text-neon-yellow' : 'bg-neon-red/[0.06] text-neon-red'}`}>{prob.difficulty.toUpperCase()}</span>
              </div>
              <h3 className="font-syne text-[13px] font-bold text-white mb-2">{prob.title}</h3>
              <p className="font-manrope text-[12px] text-z-muted line-clamp-2 leading-relaxed">{prob.description}</p>
              <div className="mt-4 flex items-center gap-2 text-accent font-instrument text-[12px] tracking-wide">
                SOLVE NOW <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <button onClick={() => { setSelectedTopic(null); setAnswer(''); setShowHint(false); }} className="flex items-center gap-2 text-z-muted hover:text-accent font-space text-[11px] tracking-[0.15em] transition-colors"><ChevronLeft className="w-4 h-4" /> BACK TO PROBLEMS</button>
          <div className="bg-z-panel border border-z-border rounded-2xl p-8">
            <div className="flex items-start justify-between mb-4">
              <span className="font-fira text-[9px] tracking-[0.2em] text-accent">{selected.topic.toUpperCase()}</span>
              <span className={`font-space text-[9px] tracking-[0.12em] px-2.5 py-1 rounded-md ${selected.difficulty === 'Easy' ? 'bg-neon-green/[0.06] text-neon-green' : selected.difficulty === 'Medium' ? 'bg-neon-yellow/[0.06] text-neon-yellow' : 'bg-neon-red/[0.06] text-neon-red'}`}>{selected.difficulty.toUpperCase()}</span>
            </div>
            <h2 className="font-syne text-xl font-bold text-white mb-4">{selected.title}</h2>
            <p className="font-dm text-sm text-z-text leading-relaxed">{selected.description}</p>
          </div>
          <div>
            <label className="font-space text-[10px] tracking-[0.25em] text-z-muted uppercase block mb-2.5">YOUR SOLUTION</label>
            <textarea value={answer} onChange={e => setAnswer(e.target.value)} rows={8} className="w-full bg-z-card border border-z-border rounded-2xl px-5 py-4 text-z-light font-fira text-sm focus:outline-none focus:border-accent/30 transition-all resize-none leading-relaxed" placeholder="Write your solution here..." />
          </div>
          <button onClick={() => setShowHint(!showHint)} className="flex items-center gap-2 px-5 py-3 border border-z-border rounded-xl font-instrument text-[12px] tracking-wide text-z-text hover:text-neon-yellow hover:border-neon-yellow/20 transition-all">
            <Sparkles className="w-4 h-4" /> {showHint ? 'HIDE HINT' : 'SHOW HINT'}
          </button>
          {showHint && (
            <div className="bg-neon-yellow/[0.03] border border-neon-yellow/10 rounded-2xl p-5 anim-slide-up">
              <div className="flex items-center gap-2 mb-2"><Sparkles className="w-4 h-4 text-neon-yellow" /><span className="font-space text-[10px] tracking-[0.25em] text-neon-yellow">HINT</span></div>
              <p className="font-dm text-sm text-z-text leading-relaxed">{selected.hint}</p>
            </div>
          )}
          <details className="bg-z-panel border border-z-border rounded-2xl overflow-hidden">
            <summary className="px-5 py-4 cursor-pointer font-instrument text-[12px] tracking-wide text-z-muted hover:text-accent transition-colors">VIEW SOLUTION</summary>
            <div className="px-5 pb-5"><pre className="bg-z-card rounded-xl p-5 font-fira text-sm text-neon-green overflow-x-auto leading-relaxed">{selected.solution}</pre></div>
          </details>
        </div>
      )}
    </div>
  );
}
