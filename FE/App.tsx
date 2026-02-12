
import React, { Suspense } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Dashboard } from './pages/dashboard/Dashboard';
import { Timeline } from './pages/logs/Timeline';
import { ModuleList } from './pages/modules/ModuleList';
import { Reports } from './pages/reports/Reports';
import { ThemeProvider } from './context/ThemeContext';

const PageLoader = () => (
  <div className="animate-pulse space-y-6 p-8">
    <div className="h-10 bg-gray-200 dark:bg-slate-700 rounded w-1/4"></div>
    <div className="grid grid-cols-4 gap-4">
      {[1, 2, 3, 4].map(i => <div key={i} className="h-32 bg-gray-200 dark:bg-slate-700 rounded-xl"></div>)}
    </div>
    <div className="h-64 bg-gray-200 dark:bg-slate-700 rounded-xl"></div>
  </div>
);

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/login" element={
            <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 transition-colors duration-300">
              <div className="max-w-md w-full p-8 bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border border-white dark:border-slate-800">
                <div className="flex justify-center mb-8">
                  <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-indigo-200 dark:shadow-indigo-900/20 shadow-xl">
                    <span className="text-white text-3xl font-black italic">IP</span>
                  </div>
                </div>
                <h1 className="text-3xl font-black text-center text-slate-900 dark:text-white mb-2">InternProof</h1>
                <p className="text-center text-slate-500 dark:text-slate-400 mb-10 font-medium">The official proof of your professional growth.</p>
                
                <div className="space-y-4">
                   <div className="space-y-1">
                     <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase px-1">Email</label>
                     <input className="w-full px-5 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium outline-none dark:text-white" placeholder="intern@company.io" />
                   </div>
                   <div className="space-y-1">
                     <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase px-1">Password</label>
                     <input className="w-full px-5 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium outline-none dark:text-white" type="password" placeholder="••••••••" />
                   </div>
                   <button 
                    className="w-full py-4 mt-4 bg-indigo-600 text-white rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 dark:shadow-none transform active:scale-[0.98]" 
                    onClick={() => window.location.hash = '/'}
                   >
                     Log In
                   </button>
                </div>
                
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-px bg-slate-100 dark:bg-slate-800 flex-1"></div>
                  <span className="text-xs font-bold text-slate-400">OR</span>
                  <div className="h-px bg-slate-100 dark:bg-slate-800 flex-1"></div>
                </div>

                <p className="mt-8 text-center text-sm font-bold text-slate-400">
                  New intern? <span className="text-indigo-600 cursor-pointer hover:underline">Get an invite</span>
                </p>
              </div>
            </div>
          } />

          <Route path="/" element={<MainLayout><Suspense fallback={<PageLoader />}><Dashboard /></Suspense></MainLayout>} />
          <Route path="/logs" element={<MainLayout><Suspense fallback={<PageLoader />}><Timeline /></Suspense></MainLayout>} />
          <Route path="/modules" element={<MainLayout><Suspense fallback={<PageLoader />}><ModuleList /></Suspense></MainLayout>} />
          
          <Route path="/summary" element={<MainLayout><div className="flex flex-col items-center justify-center h-64 text-slate-400 dark:text-slate-500 space-y-4 font-bold bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
            <p>Weekly Summary generation in progress...</p>
          </div></MainLayout>} />
          
          <Route path="/reports" element={<MainLayout><Suspense fallback={<PageLoader />}><Reports /></Suspense></MainLayout>} />
          
          <Route path="/public/:userId" element={<MainLayout><div className="max-w-4xl mx-auto p-12 bg-white dark:bg-slate-900 rounded-[3rem] shadow-sm border border-slate-50 dark:border-slate-800">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-2">Portfolio Summary</h2>
              <p className="text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest">TechFlow Solutions • 2023</p>
            </div>
            <p className="text-center text-slate-500 dark:text-slate-400 mb-8 italic">"This page represents a verified chronological record of Alex Rivera's technical contributions during their 6-month internship."</p>
          </div></MainLayout>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
