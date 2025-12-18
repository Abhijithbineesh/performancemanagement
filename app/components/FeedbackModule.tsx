'use client';

import React, { useState } from 'react';
import { Bold, Italic, List, Sparkles, Send, User } from 'lucide-react';
import { useApp } from '../context/store';
import { Feedback } from '../lib/types';
import Avatar from './Avatar';

interface FeedbackModuleProps {
  recipientId: string;
}

export default function FeedbackModule({ recipientId }: FeedbackModuleProps) {
  const { currentUser, feedback, addFeedback } = useApp();
  const [inputText, setInputText] = useState('');
  const [sentiment, setSentiment] = useState<'positive' | 'needs_improvement' | 'neutral'>('positive');

  const relevantFeedback = feedback
    .filter(f => f.recipientId === recipientId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const handleAutoCoach = () => {
    const coachingPhrases = {
      positive: "The employee consistently demonstrates exceeds expectations in this area, showing strong leadership and initiative.",
      needs_improvement: "While the employee shows potential, there is a need for more attention to detail and proactive communication.",
      neutral: "The employee meets the basic requirements of the role but should strive for more consistent output."
    };
    setInputText(prev => (prev ? prev + ' ' : '') + coachingPhrases[sentiment]);
  };

  const handleSubmit = () => {
    if (!currentUser || !inputText.trim()) return;

    const newFeedback: Feedback = {
      id: Math.random().toString(36).substr(2, 9),
      recipientId,
      author: {
        id: currentUser.id,
        name: currentUser.name,
        avatarUrl: currentUser.avatarUrl
      },
      content: inputText,
      type: currentUser.role === 'supervisor' || currentUser.role === 'admin' ? 'manager' : 'peer',
      sentiment,
      timestamp: new Date().toISOString()
    };

    addFeedback(newFeedback);
    setInputText('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Column: Editor */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          {/* Fake Toolbar */}
          <div className="bg-gray-50 border-b border-gray-200 p-2 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><Bold size={16} /></button>
              <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><Italic size={16} /></button>
              <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded"><List size={16} /></button>
            </div>
            <div className="flex items-center gap-2">
               <select 
                 value={sentiment}
                 onChange={(e) => setSentiment(e.target.value as any)}
                 className="text-xs border-gray-300 rounded focus:ring-pink-500 focus:border-pink-500 bg-white py-1 px-2"
               >
                  <option value="positive">Positive</option>
                  <option value="neutral">Neutral</option>
                  <option value="needs_improvement">Needs Improvement</option>
               </select>
               <button 
                 onClick={handleAutoCoach}
                 className="flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full hover:bg-purple-200 transition-colors"
               >
                 <Sparkles size={12} /> Auto-Coach
               </button>
            </div>
          </div>
          
          {/* Text Area */}
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Write constructive feedback..."
            className="w-full p-4 h-48 focus:outline-none resize-none text-sm text-gray-700"
          />
          
          {/* Footer */}
          <div className="p-3 border-t border-gray-100 flex justify-end">
             <button 
               onClick={handleSubmit}
               disabled={!inputText.trim()}
               className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg font-medium hover:bg-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
             >
               <Send size={16} /> Submit Feedback
             </button>
          </div>
        </div>
      </div>

      {/* Right Column: History Log */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide">Feedback History</h3>
        <div className="space-y-4">
           {relevantFeedback.length === 0 ? (
             <p className="text-gray-400 text-sm">No feedback recorded yet.</p>
           ) : (
             relevantFeedback.map(item => (
                <div key={item.id} className="bg-gray-50 p-4 rounded-xl border border-gray-100 relative group">
                   <div className="flex items-start gap-3 mb-2">
                      <Avatar name={item.author.name} size="sm" className="bg-gradient-to-tr from-purple-100 to-pink-100 text-purple-700 border border-white" />
                      <div>
                         <p className="text-sm font-bold text-gray-900">{item.author.name}</p>
                         <p className="text-xs text-gray-400">
                           {new Date(item.timestamp).toLocaleDateString()} at {new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                         </p>
                      </div>
                   </div>
                   <p className="text-sm text-gray-600 leading-relaxed pl-11">
                      {item.content}
                   </p>
                   {/* Sentiment Line */}
                   <div className={`absolute left-0 top-4 bottom-4 w-1 rounded-r-full ${
                      item.sentiment === 'positive' ? 'bg-green-400' :
                      item.sentiment === 'needs_improvement' ? 'bg-orange-400' : 'bg-gray-300'
                   }`} />
                </div>
             ))
           )}
        </div>
      </div>
    </div>
  );
}
