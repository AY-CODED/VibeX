'use client'; import { useAuth } from '@/context/AuthContext'; const VIBES = [{n:'Chill', e:'😴'}, {n:'Focused', e:'💼'}, {n:'Happy', e:'😄'}, {n:'Sad', e:'💔'}]; export default function VibeSelector() {
  const { user, updateVibe } = useAuth(); if (!user) return null;
  return ( <div className="flex space-x-2 overflow-x-auto p-4">{VIBES.map(v => <button key={v.n} onClick={() => updateVibe(`${v.n} ${v.e}`)} className={`p-2 rounded-full border ${user.currentVibe === `${v.n} ${v.e}` ? 'bg-purple-600' : ''}`}>{v.e} {v.n}</button>)}</div> );
}
