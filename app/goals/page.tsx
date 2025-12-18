'use client';

import { useState } from 'react';
import { useApp } from '../context/store';
import DashboardLayout from '../components/DashboardLayout';
import { Goal } from '../lib/types';

export default function GoalsPage() {
  const { goals, addGoal, currentUser } = useApp();
  const [showFuture, setShowFuture] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  // Filter goals based on "Future" toggle
  const visibleGoals = goals.filter(g => (showFuture ? g.type === 'Future' : g.type === 'Current'));

  const handleCreateGoal = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    if (!currentUser) return;

    const newGoal: Goal = {
        id: Math.random().toString(36).substr(2, 9),
        userId: currentUser.id,
        title: formData.get('title') as string,
        description: formData.get('description') as string,
        dueDate: formData.get('dueDate') as string,
        status: 'Not Started',
        type: showFuture ? 'Future' : 'Current',
    };
    addGoal(newGoal);
    setIsAdding(false);
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Goals</h1>
            <p className="text-sm text-gray-500">Track your progress and objectives</p>
          </div>
          <div className="flex items-center bg-white rounded-xl p-1 border border-gray-200 shadow-sm">
              <button 
                onClick={() => setShowFuture(false)}
                className={`px-6 py-2 text-sm font-medium rounded-lg transition-all ${
                    !showFuture 
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md' 
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                  Current Cycle
              </button>
              <button 
                onClick={() => setShowFuture(true)}
                className={`px-6 py-2 text-sm font-medium rounded-lg transition-all ${
                    showFuture 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md' 
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                  Future / Backlog
              </button>
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Add Goal Card */}
          <div className="border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center p-8 text-gray-400 hover:border-purple-400 hover:text-purple-600 hover:bg-purple-50/50 transition-all cursor-pointer group min-h-[240px]"
               onClick={() => setIsAdding(true)}
          >
              <div className="w-14 h-14 bg-gray-50 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-purple-100 transition-all">
                   <span className="text-3xl font-light text-gray-400 group-hover:text-purple-600">+</span>
              </div>
              <span className="font-semibold text-lg">Add New Goal</span>
              <span className="text-xs mt-1 text-gray-400 group-hover:text-purple-400">Set clear objectives</span>
          </div>

          {/* Goal Cards */}
          {visibleGoals.map(goal => (
              <div key={goal.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow group relative overflow-hidden">
                  <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl opacity-10 rounded-bl-3xl ${
                      goal.status === 'Completed' ? 'from-green-500 to-emerald-500' : 'from-blue-500 to-purple-500'
                  }`} />
                  
                  <div>
                      <div className="flex justify-between items-start mb-3">
                        <span className={`text-[10px] uppercase font-bold px-3 py-1 rounded-full ${
                            goal.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                            goal.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
                        }`}>{goal.status}</span>
                        <span className="text-xs text-gray-400 font-mono tracking-wide">{goal.dueDate}</span>
                      </div>
                      <h3 className="font-bold text-lg text-gray-900 mb-2 leading-tight">{goal.title}</h3>
                      <p className="text-sm text-gray-500 mb-6 line-clamp-3">{goal.description}</p>
                  </div>
                  <div className="pt-4 border-t border-gray-50 mt-2">
                      <div className="flex justify-between text-xs mb-1.5 font-medium text-gray-500">
                          <span>Progress</span>
                          <span>{goal.status === 'Completed' ? '100%' : '33%'}</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                          <div className={`h-full rounded-full transition-all duration-1000 ${
                              goal.status === 'Completed' 
                              ? 'bg-gradient-to-r from-green-400 to-emerald-500 w-full' 
                              : 'bg-gradient-to-r from-blue-400 to-purple-500 w-1/3'
                          }`} />
                      </div>
                  </div>
              </div>
          ))}
      </div>

      {/* Simple Modal for Adding Goal */}
      {isAdding && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200">
              <div className="bg-white p-8 rounded-2xl max-w-md w-full shadow-2xl scale-100">
                  <h2 className="text-2xl font-bold mb-1 text-gray-900">New Goal</h2>
                  <p className="text-sm text-gray-500 mb-6">Create a {showFuture ? 'Future' : 'Current'} goal for your growth.</p>
                  
                  <form onSubmit={handleCreateGoal} className="space-y-5">
                      <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1.5">Goal Title</label>
                          <input name="title" required className="w-full border border-gray-200 rounded-lg p-3 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-100 focus:border-purple-400 transition-all outline-none" placeholder="e.g. Master React Hooks" />
                      </div>
                      <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1.5">Description</label>
                          <textarea name="description" required className="w-full border border-gray-200 rounded-lg p-3 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-100 focus:border-purple-400 transition-all outline-none resize-none" rows={3} placeholder="Describe your objective..." />
                      </div>
                      <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1.5">Due Date</label>
                          <input type="date" name="dueDate" required className="w-full border border-gray-200 rounded-lg p-3 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-100 focus:border-purple-400 transition-all outline-none" />
                      </div>
                      <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-gray-50">
                          <button type="button" onClick={() => setIsAdding(false)} className="px-5 py-2.5 text-gray-500 font-medium hover:bg-gray-50 rounded-lg transition-colors">Cancel</button>
                          <button type="submit" className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg shadow-md hover:shadow-lg hover:to-pink-500 transition-all">Create Goal</button>
                      </div>
                  </form>
              </div>
          </div>
      )}
    </DashboardLayout>
  );
}
