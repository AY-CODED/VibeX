'use client'; import { useState } from 'react'; import api from '@/utils/api'; import { Heart, MessageCircle, Send } from 'lucide-react'; import Link from 'next/link'; import { useAuth } from '@/context/AuthContext';
export default function PostCard({ post }) {
  const { user } = useAuth(); const [ls, setLs] = useState(post.likes || []); const [s, setS] = useState(false);
  const l = async () => { const { data } = await api.post(`/posts/${post._id}/like`); setLs(data); };
  return ( <div className="bg-neutral-900 p-4 rounded-xl mt-4"><Link href={`/profile/${post.user._id}`}>@{post.user.username}</Link><p className="mt-2">{post.content}</p>
    <div className="flex space-x-4 mt-2"><button onClick={l}><Heart /> {ls.length}</button><button onClick={() => setS(!s)}><MessageCircle /></button></div>
  </div> );
}
