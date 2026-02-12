
export type Status = 'In Progress' | 'Completed' | 'Blocked' | 'ACTIVE' | 'COMPLETED';
export type Mood = 'Productive' | 'Average' | 'Tough';

export interface InternshipModule {
  id: string;
  name: string;
  description: string;
  progress: number; // 0-100
  totalHours: number;
  status: Status;
}

// Added Project interface for ProjectList component
export interface Project extends InternshipModule {
  title: string;
  lastUpdated: string;
}

export interface InternshipLog {
  id: string;
  date: string;
  companyName: string;
  projectName: string;
  moduleName: string;
  taskTitle: string;
  description: string;
  problems?: string;
  solution?: string;
  status: Status;
  hoursWorked: number;
  learning: string;
  mood: Mood;
  // Added optional fields for WorkLogTimeline component compatibility
  type?: string;
  timestamp?: string;
  title?: string;
  note?: string;
  evidenceUrl?: string;
}

// Added WorkLog type alias for api service
export type WorkLog = InternshipLog;

export interface User {
  id: string;
  name: string;
  email: string;
  company: string;
  role: string;
  avatar: string;
}
