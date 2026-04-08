'use client'; import { createContext, useContext, useEffect, useState } from 'react'; import api from '@/utils/api'; import { useRouter } from 'next/navigation'; const AuthContext = createContext(); export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); const [loading, setLoading] = useState(true); const router = useRouter(); useEffect(() => { checkUser(); }, []);
  const checkUser = async () => { try { const { data } = await api.get('/auth/me'); setUser(data); } catch (e) { setUser(null); } finally { setLoading(false); } };
  const login = async (email, password) => { const { data } = await api.post('/auth/login', { email, password }); setUser(data); router.push('/'); };
  const signup = async (username, email, password) => { const { data } = await api.post('/auth/signup', { username, email, password }); setUser(data); router.push('/'); };
  const logout = async () => { await api.post('/auth/logout'); setUser(null); router.push('/login'); };
  const updateVibe = async (vibe) => { const { data } = await api.put('/users/vibe', { vibe }); setUser(prev => ({ ...prev, currentVibe: data.currentVibe })); };
  return ( <AuthContext.Provider value={{ user, loading, login, signup, logout, updateVibe, setUser }}>{children}</AuthContext.Provider> );
}; export const useAuth = () => useContext(AuthContext);
