import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User as UserIcon, ChevronLeft, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ZenithLogoMark } from '../ZenithLogo';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register: doRegister } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) { setError('All fields are required'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
    const result = doRegister(name, email, password);
    if (result === true) navigate('/verify');
    else setError(result);
  };

  return (
    <div className="min-h-screen bg-z-black flex items-center justify-center relative overflow-hidden p-4">
      <div className="absolute inset-0 hex-grid-bg opacity-15" />
      <div className="absolute top-20 left-1/4 w-80 h-80 bg-neon-purple/[0.03] rounded-full blur-[120px]" />
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6"><ZenithLogoMark size={44} glow /></div>
          <h1 className="font-syne text-3xl font-bold text-white tracking-wide">CREATE ACCOUNT</h1>
          <p className="font-space text-z-muted text-[11px] tracking-[0.2em] mt-2">JOIN APEX INTELLIGENCE</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-z-panel border border-z-border rounded-2xl p-8 space-y-5">
          {error && <div className="flex items-center gap-2 text-neon-red font-dm text-sm bg-neon-red/[0.05] border border-neon-red/15 rounded-xl p-3.5"><AlertCircle className="w-4 h-4 shrink-0" /> {error}</div>}
          <div>
            <label className="font-space text-[10px] tracking-[0.25em] text-z-muted uppercase block mb-2.5">FULL NAME</label>
            <div className="relative">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-z-muted" />
              <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full bg-z-card border border-z-border rounded-xl pl-11 pr-4 py-3.5 text-z-light font-dm text-sm focus:outline-none focus:border-accent/40 transition-all" placeholder="Your full name" />
            </div>
          </div>
          <div>
            <label className="font-space text-[10px] tracking-[0.25em] text-z-muted uppercase block mb-2.5">EMAIL ADDRESS</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-z-muted" />
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-z-card border border-z-border rounded-xl pl-11 pr-4 py-3.5 text-z-light font-dm text-sm focus:outline-none focus:border-accent/40 transition-all" placeholder="you@college.edu" />
            </div>
          </div>
          <div>
            <label className="font-space text-[10px] tracking-[0.25em] text-z-muted uppercase block mb-2.5">PASSWORD</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-z-muted" />
              <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-z-card border border-z-border rounded-xl pl-11 pr-11 py-3.5 text-z-light font-dm text-sm focus:outline-none focus:border-accent/40 transition-all" placeholder="Min 6 characters" />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-z-muted hover:text-accent transition-colors">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          <button type="submit" className="w-full bg-accent hover:bg-accent-dark text-black font-manrope font-bold tracking-wide py-3.5 rounded-xl transition-all duration-300 text-sm">
            CREATE ACCOUNT
          </button>
          <p className="text-center font-dm text-sm text-z-muted">
            Already have an account?{' '}
            <button type="button" onClick={() => navigate('/login')} className="text-accent hover:text-accent-light transition-colors font-medium">Sign In</button>
          </p>
        </form>
        <button onClick={() => navigate('/')} className="mt-6 flex items-center gap-2 mx-auto text-z-muted hover:text-accent font-space text-[11px] tracking-[0.15em] transition-colors">
          <ChevronLeft className="w-4 h-4" /> BACK TO HOME
        </button>
      </div>
    </div>
  );
}
