'use client'; import { useState } from 'react'; import api from '@/utils/api';
export default function CreatePost({ onPostCreated }) {
  const [c, setC] = useState(''); const sub = async () => { if (!c.trim()) return; const { data } = await api.post('/posts', { content: c }); setC(''); onPostCreated(data); };
  return ( <div className="bg-neutral-900 p-4 rounded-xl"><textarea value={c} onChange={e => setC(e.target.value)} placeholder="Vibe?" className="w-full bg-black p-2" /><button onClick={sub} className="bg-purple-600 px-4 py-1 rounded mt-2">Post</button></div> );
}
