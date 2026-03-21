import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Hash, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function VerifyPage() {
  const navigate = useNavigate();
  const { verify } = useAuth();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    if (value && index < 5) document.getElementById(`vc-${index + 1}`)?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = code.join('');
    if (fullCode.length !== 6) { setError('Enter complete code'); return; }
    if (verify(fullCode)) navigate('/dashboard');
    else setError('Invalid code. Demo code: 123456');
  };

  return (
    <div className="min-h-screen bg-z-black flex items-center justify-center relative overflow-hidden p-4">
      <div className="absolute inset-0 hex-grid-bg opacity-15" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/[0.03] rounded-full blur-[130px]" />
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-accent/[0.06] border border-accent/15 rounded-2xl flex items-center justify-center mx-auto mb-6"><Mail className="w-7 h-7 text-accent" /></div>
          <h1 className="font-syne text-2xl font-bold text-white tracking-wide">VERIFY EMAIL</h1>
          <p className="font-space text-z-muted text-[11px] tracking-[0.15em] mt-2">WE SENT A 6-DIGIT CODE TO YOUR EMAIL</p>
          <div className="mt-3 inline-flex items-center gap-2 bg-accent/[0.06] border border-accent/15 rounded-full px-4 py-1.5">
            <Hash className="w-3 h-3 text-accent" />
            <span className="font-fira text-accent text-[11px]">Demo: 123456</span>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="bg-z-panel border border-z-border rounded-2xl p-8 space-y-6">
          {error && <div className="flex items-center gap-2 text-neon-red font-dm text-sm bg-neon-red/[0.05] border border-neon-red/15 rounded-xl p-3.5"><AlertCircle className="w-4 h-4 shrink-0" /> {error}</div>}
          <div className="flex justify-center gap-3">
            {code.map((digit, i) => (
              <input key={i} id={`vc-${i}`} type="text" inputMode="numeric" maxLength={1} value={digit} onChange={e => handleChange(i, e.target.value)}
                className="w-12 h-14 bg-z-card border border-z-border rounded-xl text-center text-white font-syne text-xl font-bold focus:outline-none focus:border-accent/50 focus:shadow-[0_0_0_3px_rgba(249,115,22,0.06)] transition-all" />
            ))}
          </div>
          <button type="submit" className="w-full bg-accent hover:bg-accent-dark text-black font-manrope font-bold tracking-wide py-3.5 rounded-xl transition-all duration-300 text-sm">
            VERIFY & CONTINUE
          </button>
        </form>
      </div>
    </div>
  );
}
