'use client'; import { useState } from 'react'; import { useAuth } from '@/context/AuthContext'; import Link from 'next/link'; export default function LoginPage() {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState(''); const { login } = useAuth();
  const handleSubmit = async (e) => { e.preventDefault(); try { await login(email, password); } catch (err) { setError(err.response?.data?.message || 'Error'); } };
  return ( <div className="flex items-center justify-center min-h-screen"><form onSubmit={handleSubmit} className="bg-neutral-900 p-8 rounded-2xl space-y-4 w-full max-w-md">
    <h1 className="text-2xl font-bold">Login</h1>
    <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-2 bg-black border rounded" required />
    <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-2 bg-black border rounded" required />
    {error && <p className="text-red-500">{error}</p>}
    <button type="submit" className="w-full p-2 bg-purple-600 rounded">Log In</button>
    <p>No account? <Link href="/signup">Signup</Link></p>
  </form></div> );
}
