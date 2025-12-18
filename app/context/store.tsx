'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, Appraisal, Goal, Feedback, Notification } from '../lib/types';
import { MOCK_USERS, MOCK_APPRAISALS, MOCK_GOALS, MOCK_NOTIFICATIONS, MOCK_FEEDBACK } from '../lib/mock-data';

interface AppState {
  currentUser: User | null;
  users: User[];
  appraisals: Appraisal[];
  goals: Goal[];
  feedback: Feedback[];
  notifications: Notification[];
  login: (userId: string) => void;
  updateAppraisal: (updated: Appraisal) => void;
  addGoal: (goal: Goal) => void;
  updateGoal: (updated: Goal) => void;
  addFeedback: (item: Feedback) => void;
  markNotificationRead: (id: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // Initialize with Mock Data
  // In a real app, we would fetch from API
  const [currentUser, setCurrentUser] = useState<User | null>(MOCK_USERS[0]); // Default to Employee
  const [users] = useState<User[]>(MOCK_USERS);
  const [appraisals, setAppraisals] = useState<Appraisal[]>(MOCK_APPRAISALS);
  const [goals, setGoals] = useState<Goal[]>(MOCK_GOALS);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);

  const [feedback, setFeedback] = useState<Feedback[]>(MOCK_FEEDBACK);

  const login = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (user) setCurrentUser(user);
  };

  const updateAppraisal = (updated: Appraisal) => {
    setAppraisals(prev => prev.map(a => a.id === updated.id ? updated : a));
  };

  const addGoal = (goal: Goal) => {
    setGoals(prev => [...prev, goal]);
  };

  const updateGoal = (updated: Goal) => {
    setGoals(prev => prev.map(g => g.id === updated.id ? updated : g));
  };

  const addFeedback = (item: Feedback) => {
      setFeedback(prev => [item, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      users,
      appraisals,
      goals,
      feedback,
      notifications,
      login,
      updateAppraisal,
      addGoal,
      updateGoal,
      addFeedback,
      markNotificationRead
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
