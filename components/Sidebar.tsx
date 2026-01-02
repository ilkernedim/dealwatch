'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

export default function Sidebar({ user }: { user: any }) {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', icon: 'dashboard', href: '/' },
    { name: 'Favorites', icon: 'favorite', href: '#' },
    { name: 'History', icon: 'history', href: '#' },
    { name: 'Settings', icon: 'settings', href: '#' },
  ];

  return (
    <aside className="w-64 bg-[#112217] border-r border-[#23482f] flex flex-col hidden lg:flex shrink-0 h-screen sticky top-0">
      <div className="h-20 flex items-center px-8 border-b border-[#23482f] shrink-0">
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#13ec5b] rounded-lg flex items-center justify-center text-[#112217]">
                <span className="material-symbols-outlined text-xl font-bold">monitoring</span>
            </div>
            <span className="text-xl font-bold text-white tracking-tight">DealWatch</span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
                <Link 
                    key={item.name} 
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                        isActive 
                        ? 'bg-[#13ec5b] text-[#112217] font-bold shadow-[0_0_15px_rgba(19,236,91,0.2)]' 
                        : 'text-[#92c9a4] hover:bg-[#162b1e] hover:text-white'
                    }`}
                >
                    <span className={`material-symbols-outlined ${isActive ? '' : 'group-hover:text-[#13ec5b] transition-colors'}`}>
                        {item.icon}
                    </span>
                    <span>{item.name}</span>
                </Link>
            );
        })}
      </nav>

      <div className="p-4 border-t border-[#23482f] shrink-0">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-[#0b1610] border border-[#23482f]">
            <div className="w-10 h-10 rounded-full bg-[#162b1e] flex items-center justify-center text-[#13ec5b] font-bold border border-[#23482f]">
                {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">{user?.name}</p>
                <p className="text-[10px] text-[#5a7a66] truncate">Pro Member</p>
            </div>
            <button 
                onClick={() => signOut()} 
                className="text-[#5a7a66] hover:text-red-500 transition-colors"
                title="Logout"
            >
                <span className="material-symbols-outlined">logout</span>
            </button>
        </div>
      </div>
    </aside>
  );
}