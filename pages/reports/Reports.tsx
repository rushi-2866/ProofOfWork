
import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  CheckSquare, 
  Settings, 
  Share2, 
  Eye,
  FileJson,
  FileCode,
  Sparkles
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { DateRangePicker } from '../../components/ui/DateRangePicker';
import { mockModules } from '../../data/mockData';

export const Reports: React.FC = () => {
  const [selectedModules, setSelectedModules] = useState<string[]>(mockModules.map(m => m.id));
  const [reportFormat, setReportFormat] = useState<'pdf' | 'link' | 'csv'>('pdf');
  const [startDate, setStartDate] = useState<Date | null>(new Date(new Date().setMonth(new Date().getMonth() - 1)));
  const [endDate, setEndDate] = useState<Date | null>(new Date());

  const toggleModule = (id: string) => {
    setSelectedModules(prev => 
      prev.includes(id) ? prev.filter(mid => mid !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-8 pb-12 transition-colors duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Report Designer</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Generate verified PDF or digital summaries for mentors & recruiters.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" className="rounded-xl gap-2 dark:text-slate-400">
            <Share2 size={18} /> Share Dashboard
          </Button>
          <Button variant="primary" className="rounded-xl gap-2 shadow-lg shadow-indigo-100 dark:shadow-none">
            <Sparkles size={18} /> AI Summary
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Configuration */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Settings size={20} />
              </div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">Configure Report</h2>
            </div>

            <div className="space-y-8">
              {/* Custom Date Range Selection */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">Report Period</label>
                <DateRangePicker 
                  startDate={startDate} 
                  endDate={endDate} 
                  onChange={(start, end) => {
                    setStartDate(start);
                    setEndDate(end);
                  }} 
                />
              </div>

              {/* Module Inclusion */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">Include Modules</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {mockModules.map(mod => (
                    <button 
                      key={mod.id}
                      onClick={() => toggleModule(mod.id)}
                      className={`flex items-center gap-3 p-4 rounded-2xl border transition-all text-left ${
                        selectedModules.includes(mod.id) 
                          ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800' 
                          : 'bg-white dark:bg-slate-900 border-gray-100 dark:border-slate-800 grayscale opacity-60'
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${selectedModules.includes(mod.id) ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                        <CheckSquare size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800 dark:text-white">{mod.name}</p>
                        <p className="text-[10px] text-slate-400 uppercase font-black">{mod.totalHours}h Logged</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Extra Details */}
              <div className="space-y-4 pt-4 border-t border-slate-50 dark:border-slate-800">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                          <Eye size={18} />
                       </div>
                       <div>
                          <p className="text-sm font-bold text-slate-800 dark:text-white">Show Detailed Work Logs</p>
                          <p className="text-xs text-slate-400">Include task descriptions and problems faced.</p>
                       </div>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 bg-slate-50 dark:bg-slate-800 dark:border-slate-700" />
                 </div>
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                          <FileCode size={18} />
                       </div>
                       <div>
                          <p className="text-sm font-bold text-slate-800 dark:text-white">Verified Certificate of Growth</p>
                          <p className="text-xs text-slate-400">Append an official proof signature.</p>
                       </div>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 bg-slate-50 dark:bg-slate-800 dark:border-slate-700" />
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Export Options & Preview */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 p-8 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Select Format</h3>
            <div className="space-y-3">
              {[
                { id: 'pdf', icon: FileText, label: 'Professional PDF', desc: 'Standard formal report' },
                { id: 'link', icon: Share2, label: 'Public Digital Link', desc: 'SEO friendly portfolio' },
                { id: 'csv', icon: FileJson, label: 'Raw CSV Data', desc: 'For external spreadsheets' },
              ].map(format => (
                <button 
                  key={format.id}
                  onClick={() => setReportFormat(format.id as any)}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                    reportFormat === format.id 
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100 dark:shadow-none' 
                      : 'bg-white dark:bg-slate-900 border-gray-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-indigo-200'
                  }`}
                >
                  <format.icon size={20} />
                  <div className="text-left">
                    <p className={`text-sm font-bold ${reportFormat === format.id ? 'text-white' : 'text-slate-800 dark:text-white'}`}>{format.label}</p>
                    <p className={`text-[10px] font-medium ${reportFormat === format.id ? 'text-indigo-100' : 'text-slate-400'}`}>{format.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            <Button 
              variant="primary" 
              className="w-full mt-10 py-4 rounded-2xl gap-2 font-black text-lg shadow-xl shadow-indigo-100 dark:shadow-none"
              disabled={!startDate || !endDate}
            >
              <Download size={20} /> Generate {reportFormat.toUpperCase()}
            </Button>
            <p className="text-[10px] text-center mt-4 text-slate-400 font-bold uppercase tracking-widest">Powered by InternProof Blockchain</p>
          </div>

          <div className="bg-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
            <h4 className="text-xl font-black mb-2 relative z-10">Pro Tip</h4>
            <p className="text-sm text-indigo-100 font-medium relative z-10">Share your digital report directly with HR to speed up the internship verification process.</p>
            <button className="mt-6 text-sm font-black flex items-center gap-2 hover:gap-3 transition-all relative z-10">
              Read Documentation <Share2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
