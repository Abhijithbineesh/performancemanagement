'use client';

import Sidebar from './Sidebar';
import Header from './Header';
import RoleSwitcher from './RoleSwitcher';
import { useApp } from '../context/store';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { currentUser } = useApp();

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Fixed Sidebar */}
      <Sidebar />
      
      {/* Main Content Area - Shifted Right */}
      <div className="flex-1 flex flex-col ml-[260px] min-h-screen transition-all duration-300">
        <Header />
        
        <main className="flex-1 p-8 overflow-y-auto relative">
           <div className="max-w-7xl mx-auto space-y-6">
             {children}
           </div>
        </main>
        
        {/* Floating Dev Tool */}
        <RoleSwitcher />
      </div>
    </div>
  );
}
