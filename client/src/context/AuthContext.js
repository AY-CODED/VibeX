'use client'; import { createContext, useContext, useEffect, useState } from 'react'; import api from '@/utils/api'; import { useRouter } from 'next/navigation'; const AuthContext = createContext(); export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); const [loading, setLoading] = useState(true); const router = useRouter(); useEffect(() => { api.get('/auth/me').then(r => setUser(r.data)).catch(() => setUser(null)).finally(() => setLoading(false)); }, []);
  const login = async (e, p) => { const { data } = await api.post('/auth/login', { email: e, password: p }); setUser(data); router.push('/'); };
  const signup = async (u, e, p) => { const { data } = await api.post('/auth/signup', { username: u, email: e, password: p }); setUser(data); router.push('/'); };
  const logout = async () => { await api.post('/auth/logout'); setUser(null); router.push('/login'); };
  const updateVibe = async (v) => { const { data } = await api.put('/users/vibe', { vibe: v }); setUser(data); };
  return ( <AuthContext.Provider value={{ user, loading, login, signup, logout, updateVibe }}>{children}</AuthContext.Provider> );
}; export const useAuth = () => useContext(AuthContext);
