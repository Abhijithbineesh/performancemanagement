'use client';

import DashboardLayout from '../components/DashboardLayout';
import { BookOpen, MessageSquare, CheckCircle } from 'lucide-react';

export default function LibraryPage() {
  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Content Library</h1>
        <p className="text-gray-500 text-sm mt-1">Manage competencies, coaching comments, and learning resources.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Core Competencies Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer group">
           <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-100 transition-colors">
              <CheckCircle size={24} />
           </div>
           <h3 className="font-bold text-lg text-gray-900 mb-2">Core Competencies</h3>
           <p className="text-gray-500 text-sm mb-4">
             Manage the 50+ definitions of skills and behaviors used in appraisals.
           </p>
           <span className="text-blue-600 text-sm font-medium">Manage Competencies &rarr;</span>
        </div>

        {/* Comment Coaching Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer group">
           <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600 mb-4 group-hover:bg-purple-100 transition-colors">
              <MessageSquare size={24} />
           </div>
           <h3 className="font-bold text-lg text-gray-900 mb-2">Coaching Comments</h3>
           <p className="text-gray-500 text-sm mb-4">
             Customize the library of pre-written feedback for managers.
           </p>
           <span className="text-purple-600 text-sm font-medium">Edit Comments &rarr;</span>
        </div>

        {/* Learning Resources Card (Placeholder) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer group md:col-span-2">
           <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center text-green-600 mb-4 group-hover:bg-green-100 transition-colors">
              <BookOpen size={24} />
           </div>
           <h3 className="font-bold text-lg text-gray-900 mb-2">LMS Integration</h3>
           <p className="text-gray-500 text-sm mb-4">
             Link appraisal outcomes to learning paths in your LMS.
           </p>
           <div className="flex gap-2">
              <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">Udemy</span>
              <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">LinkedIn Learning</span>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
