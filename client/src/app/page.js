'use client'; import { useState, useEffect } from 'react'; import { useAuth } from '@/context/AuthContext'; import api from '@/utils/api'; import PostCard from '@/components/PostCard'; import Navbar from '@/components/Navbar'; import VibeSelector from '@/components/VibeSelector'; import CreatePost from '@/components/CreatePost';
export default function Home() {
  const { user, loading } = useAuth(); const [ps, setPs] = useState([]); useEffect(() => { if (user) api.get('/posts').then(r => setPs(r.data)); }, [user]);
  if (loading) return <div>Loading...</div>; if (!user) return null;
  return ( <main className="p-4 pb-20"><Navbar /><VibeSelector /><CreatePost onPostCreated={p => setPs([p, ...ps])} />{ps.map(p => <PostCard key={p._id} post={p} />)}</main> );
}
