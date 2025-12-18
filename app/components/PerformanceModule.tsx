'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, AlertCircle, Info } from 'lucide-react';
import { Competency, Appraisal, Score } from '../lib/types';
import { KPI_DEFINITIONS } from '../lib/mock-data';
import ScoreSlider from './ScoreSlider';

interface PerformanceModuleProps {
  appraisal: Appraisal;
  isManagerView: boolean;
  onScoreChange: (kpiId: string, val: number, isManager: boolean) => void;
  onCommentChange: (kpiId: string, comment: string, isManager: boolean) => void;
}

export default function PerformanceModule({ 
  appraisal, 
  isManagerView, 
  onScoreChange, 
  onCommentChange 
}: PerformanceModuleProps) {
  // Track expanded state for accordion
  const [expandedId, setExpandedId] = useState<string | null>(KPI_DEFINITIONS[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="space-y-4">
      {KPI_DEFINITIONS.map((kpi) => {
        const scoreData = appraisal.scores.find(s => s.kpiId === kpi.id);
        const selfScore = scoreData?.selfScore || 0;
        const managerScore = scoreData?.managerScore || 0;
        const selfComment = scoreData?.selfComment || '';
        const managerComment = scoreData?.managerComment || '';

        const isExpanded = expandedId === kpi.id;
        
        // Validation Logic
        const activeScore = isManagerView ? managerScore : selfScore;
        const isOutlier = activeScore <= 1.0 || activeScore >= 5.0;
        const activeComment = isManagerView ? managerComment : selfComment;
        const showWarning = isOutlier && (!activeComment || activeComment.length < 10);

        return (
          <div 
             key={kpi.id} 
             className={`border rounded-xl transition-all duration-300 ${isExpanded ? 'bg-white border-pink-200 shadow-md ring-1 ring-pink-50' : 'bg-white border-gray-100'}`}
          >
             {/* Header Row (Always Visible) */}
             <div 
               onClick={() => toggleExpand(kpi.id)}
               className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 rounded-t-xl"
             >
                <div className="flex items-center gap-4">
                   <div className={`p-2 rounded-lg ${isExpanded ? 'bg-pink-100 text-pink-600' : 'bg-gray-100 text-gray-500'}`}>
                      {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                   </div>
                   <div>
                       <h3 className={`font-bold ${isExpanded ? 'text-gray-900' : 'text-gray-700'}`}>{kpi.name}</h3>
                       <p className="text-sm text-gray-500 w-full max-w-md truncate">{kpi.description}</p>
                   </div>
                </div>

                <div className="flex items-center gap-6">
                    {/* Summary Score Tag */}
                    <div className="text-right">
                        <p className="text-xs text-gray-400 uppercase tracking-wide">Score</p>
                        <div className={`text-xl font-bold ${activeScore > 0 ? 'text-gray-900' : 'text-gray-300'}`}>
                            {activeScore > 0 ? activeScore.toFixed(1) : '-'}
                        </div>
                    </div>
                </div>
             </div>

             {/* Expanded Content */}
             {isExpanded && (
               <div className="p-6 border-t border-gray-100 bg-gray-50/30">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      {/* Left: Description & Context */}
                      <div className="lg:col-span-4 space-y-4">
                          <div className="bg-blue-50 text-blue-800 p-4 rounded-lg text-sm flex gap-3 items-start">
                              <Info size={18} className="mt-0.5 shrink-0" />
                              <p>{kpi.description}. Weight: <strong>{kpi.weight}%</strong></p>
                          </div>
                          
                          {/* Manager Comparison View: Show Employee Score Read-Only */}
                          {isManagerView && (
                             <div className="p-4 bg-gray-100 rounded-lg border border-gray-200">
                                 <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Employee Self-Eval</p>
                                 <div className="flex justify-between items-center mb-2">
                                     <span className="font-bold text-gray-700">{selfScore.toFixed(1)}</span>
                                     <span className="text-xs text-gray-400">Read Only</span>
                                 </div>
                                 <div className="w-full h-2 bg-gray-300 rounded-full overflow-hidden">
                                     <div className="h-full bg-gray-500" style={{ width: `${(selfScore/5)*100}%` }}></div>
                                 </div>
                                 <p className="text-sm text-gray-600 mt-2 italic">"{selfComment}"</p>
                             </div>
                          )}
                      </div>

                      {/* Right: Scoring Inputs */}
                      <div className="lg:col-span-8 space-y-6">
                           <div>
                               <div className="flex justify-between items-center mb-4">
                                   <label className="text-sm font-bold text-gray-700">
                                       {isManagerView ? 'Your Assessment' : 'Self Assessment'}
                                   </label>
                                   {isOutlier && (
                                       <span className="flex items-center gap-1 text-xs font-bold text-red-500 animate-pulse">
                                           <AlertCircle size={14} /> 
                                           Mandatory comment required for extreme scores
                                       </span>
                                   )}
                               </div>
                               
                               {/* The Sync Engine: ScoreSlider handles both slider and input */}
                               <ScoreSlider 
                                  value={activeScore}
                                  onChange={(val) => onScoreChange(kpi.id, val, isManagerView)}
                                  label="" // Handled above
                               />
                           </div>

                           {/* Comment Box */}

                           {/* Comment Box with Tabs */}
                           <div>
                               <div className="flex justify-between items-end mb-2">
                                   <label className="block text-sm font-medium text-gray-700">Comments & Justification</label>
                                   <div className="flex bg-gray-100 p-1 rounded-lg">
                                       <button className="px-3 py-1 text-xs font-bold rounded-md bg-white shadow-sm text-gray-800">Feedback</button>
                                       <button 
                                          onClick={() => onCommentChange(kpi.id, activeComment + (activeComment ? '\n\n' : '') + "Demonstrates consistent improvement in this area. Continue to focus on proactive communication.", isManagerView)}
                                          className="px-3 py-1 text-xs font-medium rounded-md text-gray-500 hover:text-purple-600 hover:bg-gray-50 flex items-center gap-1"
                                       >
                                           ✨ Coaching Assistant
                                       </button>
                                   </div>
                               </div>
                               <div className="relative">
                                   <textarea
                                      value={activeComment}
                                      onChange={(e) => onCommentChange(kpi.id, e.target.value, isManagerView)}
                                      placeholder={isManagerView ? "Provide feedback to the employee..." : "Describe your achievements..."}
                                      rows={4}
                                      className={`w-full p-4 rounded-xl border text-sm focus:ring-2 focus:outline-none transition-all ${
                                          showWarning 
                                            ? 'border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50' 
                                            : 'border-gray-200 focus:border-purple-300 focus:ring-purple-100 bg-white'
                                      }`}
                                   />
                                   <div className="absolute bottom-3 right-3 flex gap-2">
                                       <button className="p-1.5 text-gray-400 hover:text-gray-600 rounded bg-gray-50 hover:bg-gray-100" title="Bold"><strong className="font-serif">B</strong></button>
                                       <button className="p-1.5 text-gray-400 hover:text-gray-600 rounded bg-gray-50 hover:bg-gray-100" title="Italic"><em className="font-serif">I</em></button>
                                       <button className="p-1.5 text-gray-400 hover:text-gray-600 rounded bg-gray-50 hover:bg-gray-100" title="Bulleted List">☰</button>
                                   </div>
                               </div>
                               {showWarning && (
                                   <p className="text-xs text-red-500 mt-1 font-medium">
                                       * You must provide a specific reason for this score before finalizing.
                                   </p>
                               )}
                           </div>
                      </div>
                  </div>
               </div>
             )}
          </div>
        );
      })}
    </div>
  );
}
