
import React from 'react';
import { mockProjects } from '../../data/mockData';
import { Button } from '../../components/ui/Button';
import { MoreHorizontal, ArrowRight, ExternalLink } from 'lucide-react';

export const ProjectList: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Your Projects</h1>
        <div className="flex gap-2">
          <select className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm">
            <option>All Status</option>
            <option>Active</option>
            <option>Completed</option>
          </select>
          <Button variant="primary">New Project</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProjects.map((project) => (
          <div key={project.id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow group overflow-hidden">
            <div className="p-5">
              <div className="flex justify-between items-start mb-4">
                <div className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                  project.status === 'ACTIVE' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'
                }`}>
                  {project.status}
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreHorizontal size={20} />
                </button>
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                {project.description}
              </p>

              <div className="mt-6 flex items-center justify-between text-sm">
                <div className="flex items-center gap-1.5 text-gray-600 font-medium">
                  <span className="text-gray-400 font-normal">Worked:</span>
                  {project.totalHours}h
                </div>
                <div className="flex -space-x-2">
                  <img src="https://picsum.photos/seed/1/32" className="w-8 h-8 rounded-full border-2 border-white" alt="Team" />
                  <img src="https://picsum.photos/seed/2/32" className="w-8 h-8 rounded-full border-2 border-white" alt="Team" />
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 px-5 py-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-400">Updated {new Date(project.lastUpdated).toLocaleDateString()}</span>
              <button className="text-indigo-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                Manage <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
        
        {/* Empty / Create State */}
        <div className="border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center p-8 bg-gray-50/50 hover:bg-gray-50 transition-colors cursor-pointer">
          <div className="w-12 h-12 rounded-full bg-white shadow-sm border flex items-center justify-center text-gray-400 mb-4">
            <Plus size={24} />
          </div>
          <p className="font-semibold text-gray-600">Start a new project</p>
          <p className="text-sm text-gray-400 mt-1">Scale your proof of work today</p>
        </div>
      </div>
    </div>
  );
};

const Plus = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);
