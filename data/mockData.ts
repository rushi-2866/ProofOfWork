
import { User, InternshipLog, InternshipModule, Project } from '../types';

export const currentUser: User = {
  id: 'u1',
  name: 'Alex Rivera',
  email: 'alex.rivera@intern.io',
  company: 'TechFlow Solutions',
  role: 'Frontend Intern',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
};

export const mockModules: InternshipModule[] = [
  { id: 'm1', name: 'Authentication', description: 'Implementing OAuth and JWT flows.', progress: 100, totalHours: 24, status: 'Completed' },
  { id: 'm2', name: 'Dashboard UI', description: 'Building the main analytical view.', progress: 65, totalHours: 42, status: 'In Progress' },
  { id: 'm3', name: 'API Integration', description: 'Connecting frontend to REST endpoints.', progress: 30, totalHours: 12, status: 'Blocked' },
  { id: 'm4', name: 'Performance Opt', description: 'Optimizing render cycles and assets.', progress: 10, totalHours: 4, status: 'In Progress' },
];

// Added mockProjects for ProjectList component
export const mockProjects: Project[] = mockModules.map(m => ({
  ...m,
  title: m.name,
  lastUpdated: new Date().toISOString(),
  status: m.status === 'Completed' ? 'COMPLETED' : 'ACTIVE'
}));

export const mockLogs: InternshipLog[] = [
  {
    id: 'l1',
    date: '2023-10-27',
    companyName: 'TechFlow Solutions',
    projectName: 'InternProof',
    moduleName: 'Dashboard UI',
    taskTitle: 'Integrate Recharts',
    description: 'Added weekly activity bar chart and module pie chart.',
    problems: 'Responsive container not working as expected.',
    solution: 'Used CSS flex-basis and aspect-ratio.',
    status: 'Completed',
    hoursWorked: 6,
    learning: 'Recharts library handles window resize events gracefully.',
    mood: 'Productive',
    type: 'FEATURE',
    timestamp: '2023-10-27T10:00:00Z',
    title: 'Integrate Recharts',
    note: 'Added weekly activity bar chart and module pie chart.'
  },
  {
    id: 'l2',
    date: '2023-10-26',
    companyName: 'TechFlow Solutions',
    projectName: 'InternProof',
    moduleName: 'Authentication',
    taskTitle: 'JWT Token Refresh',
    description: 'Implemented silent refresh logic in Axios interceptors.',
    status: 'Completed',
    hoursWorked: 8,
    learning: 'Axios interceptors are powerful for global auth logic.',
    mood: 'Average',
    type: 'FIX',
    timestamp: '2023-10-26T14:30:00Z',
    title: 'JWT Token Refresh',
    note: 'Implemented silent refresh logic in Axios interceptors.'
  },
  {
    id: 'l3',
    date: '2023-10-25',
    companyName: 'TechFlow Solutions',
    projectName: 'InternProof',
    moduleName: 'API Integration',
    taskTitle: 'Endpoint Mapping',
    description: 'Mapping backend DTOs to frontend interfaces.',
    status: 'Blocked',
    hoursWorked: 4,
    learning: 'Backend contract needs more clarity on error codes.',
    mood: 'Tough',
    type: 'RESEARCH',
    timestamp: '2023-10-25T09:15:00Z',
    title: 'Endpoint Mapping',
    note: 'Mapping backend DTOs to frontend interfaces.'
  }
];

export const stats = {
  totalHours: 156,
  tasksCompleted: 24,
  tasksInProgress: 12,
  weeklyData: [
    { day: 'Mon', hours: 8 },
    { day: 'Tue', hours: 7.5 },
    { day: 'Wed', hours: 9 },
    { day: 'Thu', hours: 6 },
    { day: 'Fri', hours: 8.5 },
  ]
};
