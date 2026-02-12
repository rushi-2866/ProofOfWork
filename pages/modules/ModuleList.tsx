
import React from 'react';
import { mockModules } from '../../data/mockData';
import { Button } from '../../components/ui/Button';
import { Settings, MoreVertical, Plus, Layers, Target } from 'lucide-react';

export const ModuleList: React.FC = () => {
  return (
    <div className="space-y-6 transition-colors duration-300">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Project Modules</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Breakdown of your internship technical areas.</p>
        </div>
        <Button variant="primary" className="rounded-xl gap-2 shadow-lg shadow-indigo-100 dark:shadow-none">
          <Plus size={18} /> Add Module
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {mockModules.map((mod) => (
          <div key={mod.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Layers size={24} />
              </div>
              <button className="text-slate-300 dark:text-slate-600 hover:text-slate-600 dark:hover:text-slate-300">
                <MoreVertical size={20} />
              </button>
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{mod.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 h-10 mb-6">{mod.description}</p>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                  <Target size={12} /> Progress
                </span>
                <span className="text-sm font-black text-indigo-600 dark:text-indigo-400">{mod.progress}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${
                    mod.progress === 100 ? 'bg-emerald-500 dark:bg-emerald-400' : 'bg-indigo-600 dark:bg-indigo-500'
                  }`}
                  style={{ width: `${mod.progress}%` }}
                ></div>
              </div>

              <div className="pt-4 mt-2 border-t border-slate-50 dark:border-slate-800 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-300 dark:text-slate-600 uppercase">Effort Spent</span>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{mod.totalHours} Hours</span>
                </div>
                <div className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                  mod.status === 'Completed' ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 
                  mod.status === 'Blocked' ? 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400' : 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
                }`}>
                  {mod.status}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
