'use client'; import { useState } from 'react'; import { useAuth } from '@/context/AuthContext'; import Link from 'next/link'; export default function LoginPage() {
  const [e, setE] = useState(''); const [p, setP] = useState(''); const { login } = useAuth();
  return ( <div className="p-8 flex flex-col space-y-4 max-w-md mx-auto"><h1>Login</h1><input placeholder="Email" onChange={x => setE(x.target.value)} className="bg-neutral-800 p-2" /><input type="password" placeholder="Password" onChange={x => setP(x.target.value)} className="bg-neutral-800 p-2" /><button onClick={() => login(e, p)} className="bg-purple-600 p-2">Login</button><Link href="/signup">Signup</Link></div> );
}
