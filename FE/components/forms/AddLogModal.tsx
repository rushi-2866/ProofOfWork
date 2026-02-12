
import React, { useState } from 'react';
import { X, Clock, Smile } from 'lucide-react';
import { Button } from '../ui/Button';

interface AddLogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (log: any) => void;
}

export const AddLogModal: React.FC<AddLogModalProps> = ({ isOpen, onClose, onAdd }) => {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    projectName: 'InternProof',
    moduleName: '',
    taskTitle: '',
    description: '',
    hoursWorked: 2,
    status: 'In Progress',
    learning: '',
    mood: 'Productive'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] transition-colors duration-300">
        <div className="p-6 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center bg-white dark:bg-slate-900 sticky top-0">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">New Daily Log</h2>
            <p className="text-sm text-gray-500 dark:text-slate-400">Log your work in seconds.</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg text-gray-400">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Project</label>
              <input 
                className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm dark:text-white"
                value={formData.projectName}
                onChange={(e) => setFormData({...formData, projectName: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Module</label>
              <select 
                className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm dark:text-white"
                value={formData.moduleName}
                onChange={(e) => setFormData({...formData, moduleName: e.target.value})}
              >
                <option value="">Select Module</option>
                <option value="Authentication">Authentication</option>
                <option value="Dashboard">Dashboard</option>
                <option value="API Integration">API Integration</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Task Title</label>
            <input 
              required
              placeholder="What did you work on today?"
              className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm dark:text-white"
              value={formData.taskTitle}
              onChange={(e) => setFormData({...formData, taskTitle: e.target.value})}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Short Description</label>
            <textarea 
              rows={2}
              placeholder="Briefly explain the task..."
              className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm resize-none dark:text-white"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Hours</label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <input 
                  type="number"
                  className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm dark:text-white"
                  value={formData.hoursWorked}
                  onChange={(e) => setFormData({...formData, hoursWorked: Number(e.target.value)})}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Status</label>
              <select 
                className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm dark:text-white"
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
              >
                <option>In Progress</option>
                <option>Completed</option>
                <option>Blocked</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Mood</label>
              <div className="relative">
                <Smile className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                <select 
                  className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm dark:text-white"
                  value={formData.mood}
                  onChange={(e) => setFormData({...formData, mood: e.target.value})}
                >
                  <option>Productive</option>
                  <option>Average</option>
                  <option>Tough</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Learning of the Day</label>
            <input 
              placeholder="What's one thing you learned?"
              className="w-full px-4 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm dark:text-white"
              value={formData.learning}
              onChange={(e) => setFormData({...formData, learning: e.target.value})}
            />
          </div>
        </form>

        <div className="p-6 border-t border-gray-100 dark:border-slate-800 flex justify-end gap-3 bg-gray-50/50 dark:bg-slate-800/50">
          <Button variant="secondary" className="dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSubmit} className="px-8 shadow-lg shadow-indigo-100 dark:shadow-none">Save Daily Log</Button>
        </div>
      </div>
    </div>
  );
};
