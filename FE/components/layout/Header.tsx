import React, { useState } from 'react';
import { Bell, Search, Plus, Calendar, Moon, Sun, Menu, ChevronLeft } from 'lucide-react';
import { Button } from '../ui/Button';
import { AddLogModal } from '../forms/AddLogModal';
import { useTheme } from '../../context/ThemeContext';

interface HeaderProps {
  onMenuClick: () => void;
  isSidebarOpen: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick, isSidebarOpen }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <header className="h-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200/50 dark:border-slate-800/50 sticky top-0 z-30 px-6 md:px-10 flex items-center justify-between transition-all duration-300">
        <div className="flex items-center gap-4 flex-1">
          <button 
            onClick={onMenuClick}
            className="p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all outline-none active:scale-95 group"
            aria-label="Toggle Navigation"
          >
            {isSidebarOpen ? (
              <ChevronLeft size={22} className="group-hover:-translate-x-0.5 transition-transform" />
            ) : (
              <Menu size={22} className="group-hover:scale-110 transition-transform" />
            )}
          </button>
          
          <div className="hidden md:flex flex-1 max-w-lg">
            <div className="relative group w-full">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors pointer-events-none" />
              <input 
                type="text" 
                placeholder="Search resources, logs..." 
                className="w-full bg-slate-100 dark:bg-slate-800/50 border border-transparent focus:border-indigo-500/20 rounded-2xl pl-12 pr-4 py-2.5 text-sm font-medium focus:ring-4 focus:ring-indigo-500/5 transition-all dark:text-white dark:placeholder-slate-500 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-5">
          <div className="flex items-center bg-slate-100 dark:bg-slate-800/80 rounded-2xl p-1 shadow-inner">
            <button 
              onClick={() => theme !== 'light' && toggleTheme()}
              className={`p-2 rounded-xl transition-all ${theme === 'light' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
              title="Light Mode"
            >
              <Sun size={18} />
            </button>
            <button 
              onClick={() => theme !== 'dark' && toggleTheme()}
              className={`p-2 rounded-xl transition-all ${theme === 'dark' ? 'bg-slate-700 text-amber-400 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              title="Dark Mode"
            >
              <Moon size={18} />
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-indigo-50/50 dark:bg-indigo-900/10 rounded-xl text-indigo-700 dark:text-indigo-400 border border-indigo-100/50 dark:border-indigo-800/20">
            <Calendar size={15} />
            <span className="text-[11px] font-bold tracking-tight uppercase">
              {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            </span>
          </div>

          <Button 
            variant="primary" 
            size="md" 
            className="rounded-2xl gap-2 shadow-lg shadow-indigo-600/10 hover:-translate-y-0.5 active:translate-y-0 transition-all px-6 font-bold text-[13px]"
            onClick={() => setIsModalOpen(true)}
          >
            <Plus size={18} /> 
            <span className="hidden sm:inline">New Log</span>
          </Button>

          <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>

          <button className="p-2.5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors relative outline-none">
            <Bell size={22} />
            <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white dark:border-slate-900 shadow-sm"></span>
          </button>
        </div>
      </header>

      <AddLogModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={(log) => console.log('New Log:', log)} 
      />
    </>
  );
};