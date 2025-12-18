'use client';

import { Bell, Search, ChevronDown, Command, Calendar } from 'lucide-react';
import { useApp } from '../context/store';
import Avatar from './Avatar';

export default function Header() {
  const { currentUser, notifications } = useApp();
  const unreadCount = notifications.filter(n => !n.read).length;

  // Helper for date display
  const today = new Date().toLocaleDateString('en-US', { 
    weekday: 'long', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-50 transition-all duration-300">
       
       {/* Left: Greeting & Context */}
       <div className="flex flex-col">
         <h1 className="text-xl font-bold text-gray-800 tracking-tight flex items-center gap-2">
           Good afternoon, <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{currentUser?.name?.split(' ')[0] || 'Ace'}!</span>
         </h1>
         <p className="text-xs text-gray-400 font-medium flex items-center gap-1 mt-0.5">
           <Calendar size={10} /> {today}
         </p>
       </div>

       {/* Center: Search Bar (Modern SaaS Standard) */}
       <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <div className="relative w-full group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors" size={16} />
            <input 
              type="text" 
              placeholder="Search employees, goals, or feedback..." 
              className="w-full pl-10 pr-10 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:bg-white focus:border-purple-300 focus:ring-4 focus:ring-purple-50 outline-none transition-all placeholder:text-gray-400"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-0.5 text-gray-400">
               <Command size={10} />
               <span className="text-[10px] font-bold">K</span>
            </div>
          </div>
       </div>

       {/* Right: Actions & Profile */}
       <div className="flex items-center gap-3">
         
         {/* Status Pill (Refined) */}
         <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-full border border-gray-200">
             <div className="flex items-center gap-1.5">
               <span className="relative flex h-2 w-2">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
               </span>
               <span className="text-[10px] font-bold text-gray-600 uppercase tracking-wide">System Live</span>
             </div>
             <div className="w-px h-3 bg-gray-300 mx-1"></div>
             <span className="text-[10px] font-medium text-gray-400">Synced 2m ago</span>
         </div>

         {/* Notifications */}
         <button className="relative p-2.5 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors border border-transparent hover:border-gray-200 group">
             <Bell size={18} className="group-hover:text-gray-700" />
             {unreadCount > 0 && (
               <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
             )}
         </button>

         {/* Divider */}
         <div className="h-8 w-px bg-gray-200 mx-1"></div>

         {/* Profile Dropdown Trigger */}
         <button className="flex items-center gap-3 pl-1 pr-2 py-1 rounded-full hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all group">
            <Avatar name={currentUser?.name || 'User'} size="md" className="ring-2 ring-white shadow-sm group-hover:scale-105 transition-transform" />
            <div className="hidden xl:flex flex-col items-start">
               <span className="text-sm font-bold text-gray-700 leading-none">{currentUser?.name || 'Ace Neilson'}</span>
               <span className="text-[10px] font-medium text-gray-400 leading-none mt-1 group-hover:text-purple-500 transition-colors">Admin View</span>
            </div>
            <ChevronDown size={14} className="text-gray-400 group-hover:text-gray-600" />
         </button>

       </div>
    </header>
  );
}