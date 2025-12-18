'use client';

import React, { useState } from 'react';
import { Target, Calendar, Link as LinkIcon, Plus, BookOpen, Clock, CheckCircle } from 'lucide-react';
import { useApp } from '../context/store';
import { Goal } from '../lib/types';

interface GoalsModuleProps {
  userId: string;
}

export default function GoalsModule({ userId }: GoalsModuleProps) {
  const { goals, addGoal, currentUser } = useApp();
  const [activeTab, setActiveTab] = useState<'Current' | 'Future'>('Current');
  const [isAdding, setIsAdding] = useState(false);

  // Filter goals
  const displayGoals = goals.filter(g => g.userId === userId && g.type === activeTab);

  const handleCreateGoal = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    if (!currentUser) return;

    const newGoal: Goal = {
        id: Math.random().toString(36).substr(2, 9),
        userId,
        title: formData.get('title') as string,
        description: formData.get('description') as string,
        dueDate: formData.get('dueDate') as string,
        status: 'Not Started',
        type: activeTab,
        resourcesNeeded: formData.get('resources') as string,
        alignmentId: formData.get('alignment') as string
    };
    addGoal(newGoal);
    setIsAdding(false);
  };

  return (
    <div className="space-y-6">
       {/* Toggle Header */}
       <div className="flex justify-center">
          <div className="bg-gray-100 p-1 rounded-xl inline-flex">
             <button 
               onClick={() => setActiveTab('Current')}
               className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                 activeTab === 'Current' ? 'bg-white text-pink-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'
               }`}
             >
                Review Current Goals
             </button>
             <button 
               onClick={() => setActiveTab('Future')}
               className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                 activeTab === 'Future' ? 'bg-white text-purple-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'
               }`}
             >
                Plan Future Goals
             </button>
          </div>
       </div>

       {/* Content Area */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           {/* Add New Card */}
           <button 
              onClick={() => setIsAdding(true)}
              className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center text-gray-400 hover:border-pink-300 hover:text-pink-500 hover:bg-pink-50 transition-all group min-h-[200px]"
           >
               <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3 group-hover:bg-white group-hover:shadow-sm transition-colors">
                  <Plus size={24} />
               </div>
               <span className="font-semibold">Add New {activeTab} Goal</span>
               <span className="text-xs mt-1">Define objectives & success metrics</span>
           </button>

           {/* Goals List */}
           {displayGoals.map(goal => (
               <div key={goal.id} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                   {/* Status Badge */}
                   <div className={`absolute top-0 right-0 px-3 py-1 text-[10px] font-bold uppercase rounded-bl-lg ${
                       goal.status === 'Completed' ? 'bg-green-100 text-green-700' :
                       goal.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'
                   }`}>
                       {goal.status}
                   </div>

                   <h3 className="font-bold text-gray-900 mb-2 pr-8">{goal.title}</h3>
                   <p className="text-sm text-gray-600 mb-4 line-clamp-2">{goal.description}</p>
                   
                   <div className="space-y-2 mt-4 pt-4 border-t border-gray-50">
                       <div className="flex items-center gap-2 text-xs text-gray-500">
                           <Calendar size={14} className="text-pink-400" />
                           <span>Due: {goal.dueDate}</span>
                       </div>
                       {goal.resourcesNeeded && (
                           <div className="flex items-center gap-2 text-xs text-gray-500">
                               <BookOpen size={14} className="text-purple-400" />
                               <span className="truncate">Resource: {goal.resourcesNeeded}</span>
                           </div>
                       )}
                       {goal.alignmentId && (
                           <div className="flex items-center gap-2 text-xs text-gray-500">
                               <LinkIcon size={14} className="text-blue-400" />
                               <span>Aligned to Company Objective</span>
                           </div>
                       )}
                   </div>
               </div>
           ))}
       </div>

       {/* Create Modal */}
       {isAdding && (
           <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] backdrop-blur-sm">
               <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl animate-in fade-in zoom-in duration-200">
                   <div className="flex justify-between items-center mb-6">
                       <h2 className="text-xl font-bold text-gray-900">Create {activeTab} Goal</h2>
                   </div>
                   
                   <form onSubmit={handleCreateGoal} className="space-y-4">
                       <div>
                           <label className="block text-sm font-bold text-gray-700 mb-1">Goal Title</label>
                           <input name="title" required className="w-full border border-gray-200 rounded-lg p-2.5 focus:ring-2 focus:ring-pink-100 focus:border-pink-500 outline-none transition-all" placeholder="e.g. Increase Code Coverage to 90%" />
                       </div>
                       
                       <div>
                           <label className="block text-sm font-bold text-gray-700 mb-1">Description & Metrics</label>
                           <textarea name="description" required rows={3} className="w-full border border-gray-200 rounded-lg p-2.5 focus:ring-2 focus:ring-pink-100 focus:border-pink-500 outline-none transition-all" placeholder="Specific, Measurable, Achievable..." />
                       </div>

                       <div className="grid grid-cols-2 gap-4">
                           <div>
                               <label className="block text-sm font-bold text-gray-700 mb-1">Due Date</label>
                               <input type="date" name="dueDate" required className="w-full border border-gray-200 rounded-lg p-2.5 focus:ring-2 focus:ring-pink-100 focus:border-pink-500 outline-none" />
                           </div>
                           <div>
                               <label className="block text-sm font-bold text-gray-700 mb-1">Alignment</label>
                               <select name="alignment" className="w-full border border-gray-200 rounded-lg p-2.5 focus:ring-2 focus:ring-pink-100 focus:border-pink-500 outline-none bg-white">
                                   <option value="">None</option>
                                   <option value="obj1">Market Expansion</option>
                                   <option value="obj2">Operational Excellence</option>
                               </select>
                           </div>
                       </div>

                       <div>
                           <label className="block text-sm font-bold text-gray-700 mb-1">Resources Needed (PDP)</label>
                           <input name="resources" className="w-full border border-gray-200 rounded-lg p-2.5 focus:ring-2 focus:ring-pink-100 focus:border-pink-500 outline-none" placeholder="Training, Software, Budget..." />
                       </div>

                       <div className="flex justify-end gap-3 mt-8">
                           <button type="button" onClick={() => setIsAdding(false)} className="px-5 py-2.5 text-gray-500 font-medium hover:bg-gray-50 rounded-lg transition-colors">Cancel</button>
                           <button type="submit" className="px-5 py-2.5 bg-pink-600 text-white font-bold rounded-lg hover:bg-pink-700 shadow-md hover:shadow-lg transition-all">Create Goal</button>
                       </div>
                   </form>
               </div>
           </div>
       )}
    </div>
  );
}
