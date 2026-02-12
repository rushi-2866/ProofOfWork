
/**
 * industry-standard API client wrapper.
 * Currently uses mock data, but structured for easy Axios swap.
 */
import { mockModules, mockLogs, currentUser } from '../data/mockData';
import { Project, WorkLog, User } from '../types';

const DELAY = 500;

export const api = {
  auth: {
    login: async (credentials: any): Promise<User> => {
      await new Promise(r => setTimeout(r, DELAY));
      return currentUser;
    },
    register: async (data: any): Promise<User> => {
      await new Promise(r => setTimeout(r, DELAY));
      return currentUser;
    }
  },
  projects: {
    getAll: async (): Promise<Project[]> => {
      await new Promise(r => setTimeout(r, DELAY));
      return mockModules.map(m => ({ ...m, title: m.name, lastUpdated: new Date().toISOString() }));
    },
    getById: async (id: string): Promise<Project | undefined> => {
      await new Promise(r => setTimeout(r, DELAY));
      const m = mockModules.find(p => p.id === id);
      return m ? { ...m, title: m.name, lastUpdated: new Date().toISOString() } : undefined;
    },
    create: async (data: Partial<Project>): Promise<Project> => {
      await new Promise(r => setTimeout(r, DELAY));
      return { ...data, id: Math.random().toString(), totalHours: 0, lastUpdated: new Date().toISOString() } as Project;
    }
  },
  logs: {
    getAll: async (): Promise<WorkLog[]> => {
      await new Promise(r => setTimeout(r, DELAY));
      return mockLogs;
    },
    create: async (data: any): Promise<WorkLog> => {
      await new Promise(r => setTimeout(r, DELAY));
      return { ...data, id: Math.random().toString(), date: new Date().toISOString() } as WorkLog;
    }
  }
};
