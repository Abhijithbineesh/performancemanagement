'use client';

import { useApp } from '../context/store';
import { UserRole } from '../lib/types';

export default function RoleSwitcher() {
  const { currentUser, users, login } = useApp();

  if (!currentUser) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-50">
      <p className="text-xs text-gray-500 mb-2 uppercase tracking-bold font-bold">Prototype Role Switcher</p>
      <div className="flex flex-col gap-2">
        {(() => {
            const demoUser = users.find(u => u.role === 'user');
            const demoSup = users.find(u => u.role === 'supervisor');
            const demoAdmin = users.find(u => u.role === 'admin');
            const demoRoles = [demoUser, demoSup, demoAdmin].filter(Boolean);
            
            return demoRoles.map((u) => (
              <button
                key={u!.id}
                onClick={() => login(u!.id)}
                className={`px-3 py-2 text-sm rounded-md transition-all flex items-center justify-between gap-2 ${
                  currentUser.id === u!.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                <div className="text-left">
                    <span className="font-medium block leading-tight">{u!.name}</span>
                    <span className="text-[10px] opacity-75 uppercase tracking-wider font-bold">{u!.role}</span>
                </div>
              </button>
            ));
        })()}
      </div>
    </div>
  );
}
