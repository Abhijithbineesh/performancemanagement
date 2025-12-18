import { User, Appraisal, Goal, Feedback, Notification, Competency } from './types';

// ------------------------------------------
// MOCK USERS (HR / Industrial Focus)
// ------------------------------------------
export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Mary Corrigan',
    role: 'user',
    position: 'Payroll Specialist',
    department: 'People Operations',
    managerId: 'u2',
    hireDate: '2014-08-15',
    avatarUrl: 'https://i.pravatar.cc/150?u=marycorrigan',
  },
  {
    id: 'u2',
    name: 'Ace Neilson',
    role: 'supervisor',
    position: 'Director of People Ops',
    department: 'People Operations',
    hireDate: '2012-05-20',
    avatarUrl: 'https://i.pravatar.cc/150?u=ace',
  },
  {
    id: 'u3',
    name: 'Patricia Dopson',
    role: 'supervisor',
    position: 'VP of Human Resources',
    department: 'Human Resources',
    hireDate: '2010-01-10',
    avatarUrl: 'https://i.pravatar.cc/150?u=patricia',
  },
  {
    id: 'u4',
    name: 'Abby Locken',
    role: 'user',
    position: 'Benefits Coordinator',
    department: 'People Operations',
    managerId: 'u3',
    hireDate: '2020-11-01',
    avatarUrl: 'https://i.pravatar.cc/150?u=abby',
  },
  {
    id: 'u5',
    name: 'Samantha Abreumm',
    role: 'user',
    position: 'Talent Acquisition Spec',
    department: 'Talent Acquisition',
    managerId: 'u2',
    hireDate: '2023-02-15',
    avatarUrl: 'https://i.pravatar.cc/150?u=samantha',
  },
  {
      id: 'admin1',
      name: 'Global Admin',
      role: 'admin',
      position: 'HRIS Administrator',
      department: 'IT',
      hireDate: '2015-01-01',
      avatarUrl: 'https://i.pravatar.cc/150?u=admin'
  }
];

export const KPI_DEFINITIONS: Competency[] = [
  { id: 'kpi1', name: 'Compliance', description: 'Adheres to labor laws, safety regulations, and internal policies.', weight: 20 },
  { id: 'kpi2', name: 'Payroll Accuracy', description: 'Ensures zero errors in compensation calculations.', weight: 20 },
  { id: 'kpi3', name: 'Policy Knowledge', description: 'Demonstrates deep understanding of the Employee Handbook.', weight: 20 },
  { id: 'kpi4', name: 'Conflict Resolution', description: 'Effectively mediates workplace disputes.', weight: 20 },
  { id: 'kpi5', name: 'Confidentiality', description: 'Maintains strict privacy of sensitive employee data.', weight: 20 },
];

export const MOCK_APPRAISALS: Appraisal[] = [
  // Mary's 2025 Annual Appraisal
  {
    id: 'app1',
    employeeId: 'u1',
    managerId: 'u2',
    period: '2025 Annual Review',
    templateName: '2025 Annual Appraisal',
    status: 'Ready to Evaluate',
    dueDate: '2025-12-31',
    scores: [
      { kpiId: 'kpi1', selfScore: 4.0, managerScore: 4.0, selfComment: 'Passed all internal audits.' },
    ],
    createdAt: '2025-01-10T09:00:00Z',
    updatedAt: '2025-12-10T10:32:00Z',
  },
  // Abby's Self Eval
  {
    id: 'app2',
    employeeId: 'u4',
    managerId: 'u3',
    period: '2025 Annual Review',
    templateName: 'Benefits Specialist Eval',
    status: 'Draft',
    dueDate: '2025-11-20',
    scores: [],
    createdAt: '2025-09-30T09:00:00Z',
    updatedAt: '2025-10-01T14:00:00Z',
  },
  // Samantha's Quarterly Goals
  {
    id: 'app3',
    employeeId: 'u5',
    managerId: 'u2',
    period: 'Q1 2025 Goals',
    templateName: 'Quarterly Recruiting Goals',
    status: 'Finalized',
    dueDate: '2025-03-31',
    scores: [],
    createdAt: '2025-01-01T00:00:00Z',
    updatedAt: '2025-03-30T00:00:00Z',
  }
];

export const MOCK_TEMPLATES = [
    { id: 't1', name: 'Standard Annual Review', description: 'Core competencies + Goals' },
    { id: 't2', name: 'Introductory / Probationary Review', description: '30/60/90 Day Check-in' },
    { id: 't3', name: 'Performance Improvement Plan (PIP)', description: 'Corrective actions and timelines' },
    { id: 't4', name: 'Leadership / Supervisor Evaluation', description: 'Management competencies' },
    { id: 't5', name: 'Compliance & Safety Review', description: 'OSHA and Policy focus' },
    { id: 't6', name: 'Recruiter Performance Review', description: 'Time-to-fill and Quality-of-hire' },
    { id: 't7', name: 'Peer 360 Feedback', description: 'Multi-rater feedback' },
];

export const MOCK_GOALS: Goal[] = [
  {
    id: 'g1',
    userId: 'u1',
    title: 'Master Excel Pivot Tables',
    description: 'Achieve advanced certification in data analysis.',
    status: 'In Progress',
    dueDate: '2025-12-31',
    type: 'Current',
    resourcesNeeded: 'Advanced Excel Workshop subscription.',
  },
  {
    id: 'g2',
    userId: 'u1',
    title: 'Reduce Payroll Errors',
    description: 'Bring error rate below 0.1% for Q3.',
    status: 'Not Started',
    dueDate: '2026-06-01',
    type: 'Future',
    resourcesNeeded: 'New validation software license.',
  }
];

export const MOCK_FEEDBACK: Feedback[] = [
  {
    id: 'f1',
    recipientId: 'u1',
    author: { id: 'u2', name: 'Ace Neilson', avatarUrl: 'https://i.pravatar.cc/150?u=ace' },
    content: 'Mary has stepped up in handling escalations this quarter.',
    type: 'manager',
    sentiment: 'positive',
    timestamp: '2025-12-10T12:23:16', 
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    userId: 'u2',
    title: 'Appraisal is Ready to Evaluate',
    message: 'An appraisal for Mary Corrigan has been marked Ready to Evaluate.',
    read: false,
    createdAt: '2025-12-10T10:32:00Z',
    type: 'appraisal_due'
  },
  {
    id: 'n2',
    userId: 'u3',
    title: 'Appraisal is Ready to Evaluate',
    message: 'An appraisal for Abby Locken has been marked Ready to Evaluate.',
    read: false,
    createdAt: '2025-12-10T10:07:37Z',
    type: 'appraisal_due'
  }
];
