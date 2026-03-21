import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Zap, LogOut, Trash2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function SettingsPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [reminders, setReminders] = useState(true);
  const [saved, setSaved] = useState(false);
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 text-z-muted font-fira text-[10px] tracking-[0.25em] mb-3"><Settings className="w-3.5 h-3.5" /> CONFIGURATION</div>
        <h1 className="font-syne text-3xl font-extrabold text-white tracking-tight">SETTINGS</h1>
      </div>
      {/* Profile */}
      <div className="bg-z-panel border border-z-border rounded-2xl p-6">
        <h2 className="font-syne text-sm font-bold text-white mb-5">PROFILE</h2>
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-accent/[0.06] border border-accent/15 rounded-2xl flex items-center justify-center">
            <span className="font-syne text-2xl font-bold text-accent">{user?.avatar || 'U'}</span>
          </div>
          <div>
            <h3 className="font-syne text-lg font-bold text-white">{user?.name || 'Student'}</h3>
            <p className="font-dm text-sm text-z-muted">{user?.email || 'student@college.edu'}</p>
            <div className="flex items-center gap-3 mt-2">
              <span className="flex items-center gap-1 font-fira text-[11px] text-accent"><Zap className="w-3 h-3" />{user?.xp || 0} XP</span>
              <span className="text-z-border">·</span>
              <span className="font-fira text-[11px] text-z-muted">Joined {user?.joinedDate || 'Today'}</span>
            </div>
          </div>
        </div>
      </div>
      {/* Preferences */}
      <div className="bg-z-panel border border-z-border rounded-2xl p-6 space-y-1">
        <h2 className="font-syne text-sm font-bold text-white mb-4">PREFERENCES</h2>
        {[
          { label: 'NOTIFICATIONS', desc: 'Get quiz and note alerts', state: notifications, toggle: () => setNotifications(!notifications) },
          { label: 'DARK MODE', desc: "Always on — it's the Zenith way", state: true, toggle: () => {} },
          { label: 'STUDY REMINDERS', desc: 'Daily study reminders', state: reminders, toggle: () => setReminders(!reminders) },
        ].map((pref, i) => (
          <div key={i} className="flex items-center justify-between py-4 border-b border-z-border/30 last:border-0">
            <div>
              <div className="font-instrument text-[13px] text-white tracking-wide">{pref.label}</div>
              <div className="font-manrope text-[11px] text-z-muted mt-0.5">{pref.desc}</div>
            </div>
            <button onClick={pref.toggle} className={`w-11 h-6 rounded-full transition-colors relative ${pref.state ? 'bg-accent' : 'bg-z-card'} ${pref.label === 'DARK MODE' ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
              <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all shadow-md ${pref.state ? 'left-5.5' : 'left-0.5'}`} />
            </button>
          </div>
        ))}
      </div>
      {/* Data */}
      <div className="bg-z-panel border border-z-border rounded-2xl p-6 space-y-2">
        <h2 className="font-syne text-sm font-bold text-white mb-3">DATA</h2>
        <button onClick={() => { localStorage.removeItem('zenith_custom_notes'); localStorage.removeItem('zenith_quiz_results'); handleSave(); }}
          className="w-full text-left flex items-center gap-3 py-3 px-4 rounded-xl text-z-muted hover:text-neon-yellow hover:bg-neon-yellow/[0.03] transition-all font-instrument text-[13px] tracking-wide">
          <Trash2 className="w-4 h-4" /> CLEAR ALL PROGRESS DATA
        </button>
        <button onClick={() => { logout(); navigate('/'); }}
          className="w-full text-left flex items-center gap-3 py-3 px-4 rounded-xl text-z-muted hover:text-neon-red hover:bg-neon-red/[0.03] transition-all font-instrument text-[13px] tracking-wide">
          <LogOut className="w-4 h-4" /> SIGN OUT
        </button>
      </div>
      {saved && (
        <div className="fixed bottom-6 right-6 bg-neon-green/[0.06] border border-neon-green/15 rounded-xl px-6 py-3 flex items-center gap-2 anim-slide-up z-50">
          <CheckCircle2 className="w-4 h-4 text-neon-green" />
          <span className="font-instrument text-[12px] text-neon-green tracking-wide">SAVED SUCCESSFULLY</span>
        </div>
      )}
    </div>
  );
}
