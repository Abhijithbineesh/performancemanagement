'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Target, 
  Settings, 
  Shield, 
  ChevronDown, 
  ChevronRight,
  ClipboardList,
  BookOpen,
  FileText,
  BarChart2
} from 'lucide-react';
import { useApp } from '../context/store';
import Avatar from './Avatar';

export default function Sidebar() {
  const pathname = usePathname();
  const { currentUser } = useApp();
  const [isPerformanceOpen, setIsPerformanceOpen] = useState(true);

  if (!currentUser) return null;

  const isActive = (path: string) => pathname === path;
  const isParentActive = (paths: string[]) => paths.some(p => pathname.startsWith(p));

  return (
    <aside className="fixed left-0 top-0 h-screen w-[260px] bg-[#2e1065] text-white z-50 flex flex-col shadow-2xl">
      {/* Brand */}
      <div className="h-20 flex items-center px-6">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg">
             <div className="w-6 h-6 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-lg transform rotate-45"></div>
           </div>
           <div>
             <span className="font-bold text-lg tracking-tight block leading-none">NexaHR</span>
             <span className="text-[10px] text-purple-300 font-medium tracking-widest uppercase">Performance</span>
           </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        <NavItem 
          href="/dashboard" 
          icon={<LayoutDashboard size={20} />} 
          label="Dashboard" 
          isActive={isActive('/dashboard')} 
        />
        
        <NavItem 
          href="/team" 
          icon={<Users size={20} />} 
          label="My Team" 
          isActive={isActive('/team')} 
        />

        {/* Dropdown Section */}
        <div className="pt-2">
          <button 
            onClick={() => setIsPerformanceOpen(!isPerformanceOpen)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
              isParentActive(['/appraisals', '/goals', '/feedback', '/library', '/documents', '/reporting']) 
                ? 'bg-white/5 text-white' 
                : 'text-purple-200 hover:bg-white/5 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Target size={20} />
              <span className="font-medium text-sm">Performance</span>
            </div>
            {isPerformanceOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>
          
          {isPerformanceOpen && (
            <div className="mt-1 space-y-1 relative before:absolute before:left-6 before:top-2 before:bottom-2 before:w-px before:bg-white/10">
               <NavItem 
                 href="/appraisals" 
                 label="Appraisals" 
                 isActive={isActive('/appraisals')} 
                 isSubItem
                 icon={<ClipboardList size={18} />}
               />
               <NavItem 
                 href="/goals" 
                 label="Goals & PDP" 
                 isActive={isActive('/goals')} 
                 isSubItem
                 icon={<Target size={18} />}
               />
               <NavItem 
                 href="/library" 
                 label="Library" 
                 isActive={isActive('/library')} 
                 isSubItem
                 icon={<BookOpen size={18} />}
               />
               <NavItem 
                 href="/documents" 
                 label="Documents" 
                 isActive={isActive('/documents')} 
                 isSubItem
                 icon={<FileText size={18} />}
               />
               <NavItem 
                 href="/reporting" 
                 label="Reporting" 
                 isActive={isActive('/reporting')} 
                 isSubItem
                 icon={<BarChart2 size={18} />}
               />
            </div>
          )}
        </div>

        {currentUser.role === 'admin' && (
          <div className="mt-4 pt-4 border-t border-purple-800/50">
             <p className="px-4 text-xs font-bold text-purple-400 uppercase tracking-wider mb-2">Administration</p>
             <NavItem 
                href="/admin" 
                icon={<Shield size={20} />} 
                label="Admin Console" 
                isActive={pathname.startsWith('/admin')} 
              />
          </div>
        )}
      </nav>

      {/* Settings / Footer */}
      <div className="p-4 mx-3 mb-4 bg-purple-900/30 rounded-2xl border border-white/5">
         <div className="flex items-center gap-3 mb-3">
            <Avatar name={currentUser.name} size="md" className="border-2 border-white/20 text-xs" />
            <div className="overflow-hidden">
               <p className="text-sm font-bold truncate">{currentUser.name}</p>
               <p className="text-[10px] text-purple-300 truncate capitalize">{currentUser.role}</p>
            </div>
         </div>
         <NavItem 
           href="/settings" 
           icon={<Settings size={18} />} 
           label="Settings" 
           isActive={isActive('/settings')} 
         />
      </div>
    </aside>
  );
}

function NavItem({ 
  href, 
  icon, 
  label, 
  isActive, 
  isSubItem = false 
}: { 
  href: string; 
  icon?: React.ReactNode; 
  label: string; 
  isActive: boolean; 
  isSubItem?: boolean;
}) {
  return (
    <Link 
      href={href}
      className={`
        relative flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 group
        ${isSubItem ? 'pl-9 text-sm' : ''}
        ${isActive 
          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-900/20' 
          : 'text-purple-200 hover:bg-white/10 hover:text-white'
        }
      `}
    >
      <span className={`${isActive ? 'text-white' : 'group-hover:text-white text-purple-300 transition-colors'}`}>
        {icon}
      </span>
      <span>{label}</span>
    </Link>
  );
}
