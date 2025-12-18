'use client';

import React, { useState, useEffect, use } from 'react';
import { useApp } from '../../context/store';
import { KPI_DEFINITIONS } from '../../lib/mock-data';
import ScoreSlider from '../../components/ScoreSlider';
import { useParams, useRouter } from 'next/navigation';
import { Appraisal, Score } from '../../lib/types';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Printer, Save, CheckCircle, AlertCircle } from 'lucide-react';
import PerformanceModule from '../../components/PerformanceModule';
import FeedbackModule from '../../components/FeedbackModule';
import GoalsModule from '../../components/GoalsModule';
import Avatar from '../../components/Avatar';
import DashboardLayout from '../../components/DashboardLayout';

export default function AppraisalDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { appraisals, updateAppraisal, currentUser, users } = useApp();
  const [activeTab, setActiveTab] = useState<'performance' | 'goals' | 'feedback'>('performance');
  const [localAppraisal, setLocalAppraisal] = useState<Appraisal | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  useEffect(() => {
    const app = appraisals.find(a => a.id === id);
    if (app) {
      setLocalAppraisal(JSON.parse(JSON.stringify(app)));
    }
  }, [id, appraisals]);

  const handleScoreChange = (kpiId: string, val: number, isManager: boolean) => {
    setLocalAppraisal(prev => {
      if (!prev) return null;
      const scores = [...prev.scores];
      const existingIndex = scores.findIndex(s => s.kpiId === kpiId);
      
      const newScore: Score = existingIndex >= 0 ? { ...scores[existingIndex] } : { kpiId, selfScore: 0 };

      if (isManager) {
        newScore.managerScore = val;
      } else {
        newScore.selfScore = val;
      }

      if (existingIndex >= 0) {
        scores[existingIndex] = newScore;
      } else {
        scores.push(newScore);
      }
      return { ...prev, scores };
    });
    setHasUnsavedChanges(true);
  };

  const handleCommentChange = (kpiId: string, comment: string, isManager: boolean) => {
    setLocalAppraisal(prev => {
        if (!prev) return null;
        const scores = [...prev.scores];
        const existingIndex = scores.findIndex(s => s.kpiId === kpiId);
        
        const newScore: Score = existingIndex >= 0 ? { ...scores[existingIndex] } : { kpiId, selfScore: 0 };
  
        if (isManager) {
          newScore.managerComment = comment;
        } else {
          newScore.selfComment = comment;
        }
  
        if (existingIndex >= 0) {
          scores[existingIndex] = newScore;
        } else {
          scores.push(newScore);
        }
        return { ...prev, scores };
      });
      setHasUnsavedChanges(true);
  };

  if (!localAppraisal || !currentUser) return <div className="p-8">Loading...</div>;

  const employee = users.find(u => u.id === localAppraisal.employeeId);
  const isManagerView = currentUser.role === 'supervisor' || currentUser.role === 'admin';
  const isPerformanceComplete = localAppraisal.scores.length === KPI_DEFINITIONS.length;

  return (
    <DashboardLayout>
        <div className="max-w-6xl mx-auto pb-20 space-y-6">
        
        {/* 1. Navigation / Breadcrumbs */}
        <div className="flex items-center gap-4 mb-2 animate-in slide-in-from-left-4 duration-500">
            <Link href="/appraisals" className="group flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border border-white hover:border-purple-100 text-gray-500 font-bold hover:text-purple-600 hover:shadow-md transition-all">
                <div className="bg-gray-50 group-hover:bg-purple-50 p-1 rounded-lg transition-colors">
                    <ChevronLeft size={16} className="text-gray-400 group-hover:text-purple-500 transition-colors" />
                </div>
                <span>Back to List</span>
            </Link>
            <div className="h-4 w-px bg-gray-300" />
            <span className="text-gray-400 font-medium text-sm">Review Cycle</span>
            <ChevronRight size={14} className="text-gray-300" />
            <span className="text-gray-800 font-bold text-sm bg-white px-3 py-1 rounded-full shadow-sm border border-gray-100">
                {localAppraisal.period}
            </span>
        </div>

        {/* 2. Header Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex justify-between items-center">
            <div className="flex items-center gap-4">
                <Avatar name={employee?.name || 'User'} size="lg" className="border-4 border-white shadow-md" /> 
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{employee?.name}</h1>
                    <p className="text-gray-500 text-sm flex items-center gap-2">
                        {employee?.position}
                        <span className="w-1 h-1 bg-gray-300 rounded-full" />
                        {employee?.department}
                    </p>
                    <div className="mt-2 flex gap-2">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${
                            localAppraisal.status === 'Finalized' ? 'bg-green-100 text-green-800 border-green-200' :
                            localAppraisal.status === 'Draft' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' :
                            'bg-blue-100 text-blue-800 border-blue-200'
                        }`}>
                            {localAppraisal.status}
                        </span>
                        <span className="text-xs text-gray-400 py-0.5">Due: {localAppraisal.dueDate}</span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button className="p-2 text-gray-400 hover:text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <Printer size={20} />
                </button>
                {hasUnsavedChanges && (
                    <button className="flex items-center gap-2 px-4 py-2 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded-lg font-medium hover:bg-yellow-100 transition-colors animate-pulse">
                        <Save size={18} />
                        Save Draft
                    </button>
                )}
                <button className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-bold shadow-md hover:shadow-lg hover:to-pink-500 transition-all transform hover:scale-105 active:scale-95">
                    <CheckCircle size={18} />
                    {isManagerView ? 'Finalize Review' : 'Submit Evaluation'}
                </button>
            </div>
        </div>

        {/* 3. Tab Navigation & Content "Workhorse" */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 min-h-[600px] flex flex-col">
            {/* Tabs header */}
            <div className="flex border-b border-gray-100 px-6">
                <TabButton 
                    active={activeTab === 'performance'} 
                    onClick={() => setActiveTab('performance')}
                    label="Performance Areas"
                    isComplete={isPerformanceComplete}
                />
                <TabButton 
                    active={activeTab === 'goals'} 
                    onClick={() => setActiveTab('goals')}
                    label="Employee Goals"
                    isComplete={true} // Mock
                />
                <TabButton 
                    active={activeTab === 'feedback'} 
                    onClick={() => setActiveTab('feedback')}
                    label="Feedback & History"
                    isComplete={false} // Mock
                />
            </div>

            {/* Tab Content Canvas */}
            <div className="p-8 flex-1">

                {activeTab === 'performance' && (
                    <div className="space-y-4">
                        <PerformanceModule 
                            appraisal={localAppraisal}
                            isManagerView={isManagerView}
                            onScoreChange={handleScoreChange}
                            onCommentChange={handleCommentChange}
                        />
                    </div>
                )}
                
                {activeTab === 'goals' && (
                    <GoalsModule userId={localAppraisal.employeeId} />
                )}

                {activeTab === 'feedback' && (
                    <FeedbackModule recipientId={localAppraisal.employeeId} />
                )}
            </div>
        </div>
        </div>
    </DashboardLayout>
  );
}

function TabButton({ active, onClick, label, isComplete }: { active: boolean, onClick: () => void, label: string, isComplete: boolean }) {
    return (
        <button 
           onClick={onClick}
           className={`relative py-4 px-6 text-sm font-medium transition-colors flex items-center gap-2 ${
               active ? 'text-pink-600' : 'text-gray-500 hover:text-gray-700'
           }`}
        >
            {/* Status Dot */}
            <span className={`w-2 h-2 rounded-full ${isComplete ? 'bg-green-500' : 'bg-yellow-400'}`}></span>
            
            {label}
            
            {/* Bottom Active Border */}
            {active && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-600 rounded-t-full" />
            )}
        </button>
    )
}
