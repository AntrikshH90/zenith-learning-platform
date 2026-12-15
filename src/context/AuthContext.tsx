import { useState, useEffect, createContext, useContext, type ReactNode } from 'react';
import { type User, loadFromStorage, saveToStorage } from '../store';

interface AuthCtx {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => string | true;
  verify: (code: string) => boolean;
  logout: () => void;
  addXP: (amount: number) => void;
}

const AuthContext = createContext<AuthCtx>({} as AuthCtx);

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => loadFromStorage('zenith_user', null));
  const [pendingUser, setPendingUser] = useState<{ name: string; email: string; password: string } | null>(null);

  useEffect(() => { saveToStorage('zenith_user', user); }, [user]);

  const login = (email: string, password: string): boolean => {
    const users = loadFromStorage<Record<string, string>[]>('zenith_users', []);
    const found = users.find(u => u.email === email && u.password === password);
    if (found) {
      setUser({ id: found.id, name: found.name, email: found.email, avatar: found.name[0], xp: parseInt(found.xp || '120'), rank: 12, totalStudyTime: '42h 15m', joinedDate: found.joinedDate, verified: true });
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, password: string): string | true => {
    const users = loadFromStorage<Record<string, string>[]>('zenith_users', []);
    if (users.find(u => u.email === email)) return 'Email already registered';
    setPendingUser({ name, email, password });
    return true;
  };

  const verify = (code: string): boolean => {
    if (code === '123456' && pendingUser) {
      const users = loadFromStorage<Record<string, string>[]>('zenith_users', []);
      const newUser = { id: crypto.randomUUID(), ...pendingUser, xp: '0', joinedDate: new Date().toISOString().split('T')[0] };
      users.push(newUser);
      saveToStorage('zenith_users', users);
      setUser({ id: newUser.id, name: newUser.name, email: newUser.email, avatar: newUser.name[0], xp: 0, rank: 120, totalStudyTime: '0h 0m', joinedDate: newUser.joinedDate, verified: true });
      setPendingUser(null);
      return true;
    }
    return false;
  };

  const logout = () => { setUser(null); };
  const addXP = (amount: number) => {
    if (user) {
      const updated = { ...user, xp: user.xp + amount };
      setUser(updated);
      const users = loadFromStorage<Record<string, string>[]>('zenith_users', []);
      const idx = users.findIndex(u => u.id === user.id);
      if (idx >= 0) { users[idx].xp = String(updated.xp); saveToStorage('zenith_users', users); }
    }
  };

  return <AuthContext.Provider value={{ user, login, register, verify, logout, addXP }}>{children}</AuthContext.Provider>;
}

export { AuthContext };
