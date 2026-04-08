'use client'; import { useState } from 'react'; import api from '@/utils/api'; import { useAuth } from '@/context/AuthContext'; import { Heart, MessageCircle, Send } from 'lucide-react'; import Link from 'next/link'; export default function PostCard({ post }) {
  const { user } = useAuth(); const [ls, setLs] = useState(post.likes || []); const [cs, setCs] = useState(post.comments || []); const [ct, setCt] = useState(''); const [sc, setSc] = useState(false);
  const handleLike = async () => { try { const { data } = await api.post(`/posts/${post._id}/like`); setLs(data); } catch (e) {} };
  const handleComment = async (e) => { e.preventDefault(); if (!ct.trim()) return; try { const { data } = await api.post(`/posts/${post._id}/comment`, { content: ct }); setCs(data); setCt(''); } catch (e) {} };
  return ( <div className="bg-neutral-900 p-4 rounded-xl mb-4">
    <Link href={`/profile/${post.user._id}`}>@{post.user.username} - {post.vibe}</Link><p>{post.content}</p>{post.image && <img src={post.image} className="max-w-full rounded mt-2" />}
    <div className="flex space-x-4 mt-2"><button onClick={handleLike} className={user && ls.includes(user._id) ? 'text-pink-500' : ''}><Heart /> {ls.length}</button><button onClick={() => setSc(!sc)}><MessageCircle /> {cs.length}</button></div>
    {sc && <div className="mt-2 space-y-2">{cs.map((c, i) => <div key={i} className="text-sm"><b>@{c.user.username}:</b> {c.content}</div>)}<form onSubmit={handleComment} className="flex"><input value={ct} onChange={e => setCt(e.target.value)} placeholder="Comment" className="flex-1 bg-black p-1 rounded" /><button type="submit"><Send /></button></form></div>}
  </div> );
}
