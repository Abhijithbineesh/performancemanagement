export type UserRole = 'user' | 'supervisor' | 'admin';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatarUrl?: string;
  position: string;
  department: string;
  managerId?: string; // For employees
  hireDate: string;
}

export type AppraisalStatus = 'Draft' | 'Ready to Evaluate' | 'Finalized' | 'Overdue';

export interface Competency {
  id: string;
  name: string;
  description: string;
  weight: number; // e.g. 20 for 20%
}

export interface Score {
  kpiId: string;
  selfScore: number;
  managerScore?: number;
  selfComment?: string;
  managerComment?: string;
}

export interface Appraisal {
  id: string;
  employeeId: string;
  managerId: string;
  period: string; // e.g., "2024 Q4"
  status: AppraisalStatus;
  dueDate: string;
  templateName: string; // e.g. "Software Engineer Evaluation"
  scores: Score[];
  overallScore?: number;
  managerOverallComment?: string;
  signedByEmployee?: boolean;
  signedByManager?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Goal {
  id: string;
  userId: string;
  appraisalId?: string;
  title: string;
  description: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
  dueDate: string;
  type: 'Current' | 'Future'; // Renamed from isFuture boolean to specific type
  alignmentId?: string; 
  resourcesNeeded?: string; // PDP section
}

export interface Feedback {
  id: string;
  recipientId: string;
  author: {
    id: string;
    name: string;
    avatarUrl?: string;
  };
  content: string;
  type: 'peer' | 'manager' | 'coaching';
  sentiment: 'positive' | 'needs_improvement' | 'neutral';
  timestamp: string; // ISO String for Date AND Time
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  type: 'appraisal_due' | 'feedback_request' | 'system';
}
