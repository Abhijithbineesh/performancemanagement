'use client';

import { useApp } from '../context/store';
import DashboardLayout from '../components/DashboardLayout';
import Link from 'next/link';
import { Mail, Phone, MapPin, MoreHorizontal, FileText } from 'lucide-react';

import Avatar from '../components/Avatar';

export default function TeamPage() {
  const { users } = useApp();
  
  // Show exactly 1 of each role as requested for the prototype view
  const demoUser = users.find(u => u.role === 'user');
  const demoSup = users.find(u => u.role === 'supervisor');
  const demoAdmin = users.find(u => u.role === 'admin');

  const teamMembers = [demoUser, demoSup, demoAdmin].filter(Boolean);

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-8">
        <div>
           <h1 className="text-2xl font-bold text-gray-900">My Team</h1>
           <p className="text-sm text-gray-500">Manage your direct reports and their performance.</p>
        </div>
        <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg font-bold shadow-md hover:shadow-lg transition-all">
           + Add Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers.map((member) => (
           <div key={member!.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col items-center hover:shadow-md transition-all group relative overflow-hidden">
              <div className="absolute top-4 right-4 text-gray-400 cursor-pointer hover:text-gray-600">
                  <MoreHorizontal size={20} />
              </div>
              
              {/* Avatar */}
              <div className="mb-4">
                  <Avatar name={member!.name} size="xl" className="border-4 border-white shadow-md ring-4 ring-purple-50" />
              </div>

              {/* Info */}
              <h3 className="font-bold text-lg text-gray-900">{member!.name}</h3>
              <p className="text-purple-600 font-medium text-sm mb-1">{member!.position}</p>
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-6">{member!.department}</p>

              {/* Stats / Quick Actions */}
              <div className="w-full grid grid-cols-2 gap-3 mb-6">
                 <div className="bg-gray-50 p-2 rounded-lg text-center">
                    <p className="text-xs text-gray-500">Last Review</p>
                    <p className="font-bold text-gray-900">4.5</p>
                 </div>
                 <div className="bg-gray-50 p-2 rounded-lg text-center">
                    <p className="text-xs text-gray-500">Goals</p>
                    <p className="font-bold text-gray-900">3/5</p>
                 </div>
              </div>

              {/* Contact / Actions */}
              <div className="w-full flex gap-2">
                 <button className="flex-1 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 text-sm font-medium">
                    <Mail size={16} /> Email
                 </button>
                 <Link href={`/appraisals`} className="flex-1 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 text-sm font-medium shadow-sm">
                    <FileText size={16} /> Review
                 </Link>
              </div>
           </div>
        ))}

        {/* Add New Placeholder */}
        <div className="border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center p-6 text-gray-400 hover:border-purple-300 hover:text-purple-500 hover:bg-purple-50/30 transition-all cursor-pointer min-h-[300px]">
           <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-3">
               <span className="text-4xl font-light">+</span>
           </div>
           <span className="font-medium">Add Team Member</span>
        </div>
      </div>
    </DashboardLayout>
  );
}
