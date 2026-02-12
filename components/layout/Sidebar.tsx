import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Clock, 
  Layers, 
  FileText, 
  UserCircle, 
  LogOut, 
  Calendar,
  Sparkles,
  X,
  ChevronRight
} from 'lucide-react';
import { currentUser } from '../../data/mockData';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Clock, label: 'Work Logs', path: '/logs' },
  { icon: Layers, label: 'Modules', path: '/modules' },
  { icon: Calendar, label: 'Weekly Summary', path: '/summary' },
  { icon: FileText, label: 'Reports', path: '/reports' },
  { icon: UserCircle, label: 'Public Profile', path: `/public/${currentUser.id}` },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 bg-white dark:bg-slate-900 border-r border-slate-200/60 dark:border-slate-800/60 
      flex flex-col transform transition-all duration-300 ease-in-out shadow-2xl lg:shadow-none
      lg:static lg:z-auto
      ${isOpen ? 'translate-x-0 w-72' : '-translate-x-full lg:translate-x-0 lg:w-0 lg:opacity-0 pointer-events-none lg:pointer-events-none overflow-hidden'}
    `}>
      <div className="p-8 flex items-center justify-between min-w-[288px]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
            <Sparkles className="text-white" size={22} />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">InternProof</span>
        </div>
        <button 
          onClick={onClose} 
          className="lg:hidden p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto custom-scrollbar min-w-[288px]">
        <p className="px-4 text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500 mb-6 mt-4">Main Navigation</p>
        <div className="space-y-1.5">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center justify-between px-4 py-3.5 text-[14px] font-bold rounded-2xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100/60 dark:hover:bg-slate-800/60 hover:text-indigo-600 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <item.icon size={19} className={`transition-transform duration-200 ${isActive ? 'text-white' : 'group-hover:scale-110'}`} />
                  {item.label}
                </div>
                {isActive && <ChevronRight size={14} className="text-white/70" />}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="p-6 border-t border-slate-100 dark:border-slate-800/50 min-w-[288px]">
        <div className="p-4 bg-slate-50/80 dark:bg-slate-800/40 rounded-[1.25rem] border border-slate-200/50 dark:border-slate-800/50 group cursor-pointer hover:border-indigo-500/30 transition-all">
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              <img 
                src={currentUser.avatar} 
                alt="Avatar" 
                className="w-11 h-11 rounded-[14px] bg-white dark:bg-slate-700 shadow-sm border border-slate-200 dark:border-slate-600" 
              />
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-[2.5px] border-white dark:border-slate-800 rounded-full shadow-sm"></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{currentUser.name}</p>
              <p className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.1em] truncate">{currentUser.role}</p>
            </div>
          </div>
        </div>
        
        <button className="mt-4 flex w-full items-center gap-3 px-4 py-3 text-sm font-bold text-slate-400 hover:text-rose-600 dark:text-slate-500 dark:hover:text-rose-400 rounded-2xl hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all duration-300">
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};