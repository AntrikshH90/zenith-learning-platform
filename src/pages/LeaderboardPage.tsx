import { Trophy, Flame } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LeaderboardPage() {
  const { user } = useAuth();
  const leaderboard = [
    { rank: 1, name: 'Arjun Mehta', xp: 2840, streak: 45, badge: '🏆' },
    { rank: 2, name: 'Priya Sharma', xp: 2650, streak: 38, badge: '🥈' },
    { rank: 3, name: 'Rahul Kumar', xp: 2510, streak: 32, badge: '🥉' },
    { rank: 4, name: 'Sneha Desai', xp: 2380, streak: 28, badge: '' },
    { rank: 5, name: 'Vikram Patel', xp: 2200, streak: 25, badge: '' },
    { rank: 6, name: 'Anita Rao', xp: 2050, streak: 22, badge: '' },
    { rank: 7, name: 'Karthik Nair', xp: 1920, streak: 20, badge: '' },
    { rank: 8, name: 'Maya Lakshmi', xp: 1800, streak: 18, badge: '' },
    { rank: 9, name: 'Rohan Gupta', xp: 1650, streak: 15, badge: '' },
    { rank: 10, name: 'Divya Joshi', xp: 1520, streak: 12, badge: '' },
    { rank: 11, name: 'Amit Singh', xp: 1400, streak: 10, badge: '' },
    { rank: 12, name: user?.name || 'You', xp: user?.xp || 120, streak: 7, badge: '⚡' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 text-neon-yellow font-fira text-[10px] tracking-[0.25em] mb-3"><Trophy className="w-3.5 h-3.5" /> RANKINGS</div>
        <h1 className="flex items-baseline gap-4 flex-wrap">
          <span className="font-syne text-4xl font-extrabold text-white tracking-tight">LEADER</span>
          <span className="font-dm text-4xl font-light text-z-muted italic">Board</span>
        </h1>
      </div>
      {/* Top 3 */}
      <div className="grid md:grid-cols-3 gap-4">
        {leaderboard.slice(0, 3).map((entry, i) => (
          <div key={i} className={`bg-z-panel border rounded-2xl p-7 text-center transition-all duration-300 ${i === 0 ? 'border-neon-yellow/15 md:-mt-4 card-hover' : 'border-z-border'}`}>
            <div className="text-4xl mb-4">{entry.badge}</div>
            <div className="w-16 h-16 bg-accent/[0.05] border border-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="font-syne text-xl font-bold text-accent">{entry.name[0]}</span>
            </div>
            <h3 className="font-syne text-sm font-bold text-white">{entry.name}</h3>
            <div className="font-bebas text-3xl text-accent mt-2">{entry.xp}</div>
            <div className="font-space text-[8px] tracking-[0.25em] text-z-muted">XP</div>
            <div className="flex items-center justify-center gap-1.5 mt-3 text-neon-yellow">
              <Flame className="w-3.5 h-3.5" /><span className="font-fira text-[11px]">{entry.streak} day streak</span>
            </div>
          </div>
        ))}
      </div>
      {/* Rest */}
      <div className="bg-z-panel border border-z-border rounded-2xl overflow-hidden">
        {leaderboard.slice(3).map((entry, i) => (
          <div key={i} className={`flex items-center gap-4 px-6 py-4 border-b border-z-border/40 last:border-0 transition-colors ${entry.name === (user?.name || 'You') ? 'bg-accent/[0.03]' : 'hover:bg-z-card/50'}`}>
            <span className="font-syne text-sm font-bold text-z-muted w-8">#{entry.rank}</span>
            <div className="w-9 h-9 bg-z-card border border-z-border rounded-full flex items-center justify-center">
              <span className="font-syne text-[12px] font-bold text-z-text">{entry.name[0]}</span>
            </div>
            <div className="flex-1"><span className="font-dm text-sm text-white">{entry.name} {entry.badge}</span></div>
            <div className="flex items-center gap-1.5 text-neon-yellow"><Flame className="w-3 h-3" /><span className="font-fira text-[10px]">{entry.streak}</span></div>
            <div className="text-right min-w-[80px]">
              <span className="font-syne text-sm font-bold text-accent">{entry.xp}</span>
              <span className="font-space text-[8px] tracking-[0.15em] text-z-muted ml-1">XP</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
