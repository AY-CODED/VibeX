'use client'; import { useEffect, useState } from 'react'; import { useParams } from 'next/navigation'; import { useAuth } from '@/context/AuthContext'; import api from '@/utils/api'; import Navbar from '@/components/Navbar'; import PostCard from '@/components/PostCard'; export default function ProfilePage() {
  const { id } = useParams(); const { user } = useAuth(); const [p, setP] = useState(null); const [ps, setPs] = useState([]); const [f, setF] = useState(false);
  useEffect(() => { api.get(`/users/${id}`).then(r => { setP(r.data); if (user) setF(r.data.followers.some(x => x._id === user._id)); }); api.get(`/posts/user/${id}`).then(r => setPs(r.data)); }, [id, user]);
  const follow = async () => { await api.post(`/users/${id}/${f ? 'unfollow' : 'follow'}`); setF(!f); };
  if (!p) return null;
  return ( <main className="p-4 pb-20"><Navbar /><h1>@{p.username}</h1><p>{p.currentVibe}</p>{user && user._id !== id && <button onClick={follow}>{f ? 'Unfollow' : 'Follow'}</button>}{ps.map(x => <PostCard key={x._id} post={x} />)}</main> );
}
