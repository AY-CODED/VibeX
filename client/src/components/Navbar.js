'use client'; import Link from 'next/link'; import { useAuth } from '@/context/AuthContext'; import { Home, User, LogOut, PlusSquare } from 'lucide-react';
export default function Navbar() {
  const { user, logout } = useAuth(); if (!user) return null;
  return ( <nav className="fixed bottom-0 left-0 right-0 p-4 bg-black flex justify-around border-t border-neutral-800"><Link href="/"><Home /></Link><Link href="/create"><PlusSquare /></Link><Link href={`/profile/${user._id}`}><User /></Link><button onClick={logout}><LogOut /></button></nav> );
}
