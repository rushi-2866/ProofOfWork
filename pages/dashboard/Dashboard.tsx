import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Clock, CheckCircle2, Target, ArrowUpRight, TrendingUp, Zap } from 'lucide-react';
import { stats, mockModules, mockLogs } from '../../data/mockData';
import { Button } from '../../components/ui/Button';
import { useTheme } from '../../context/ThemeContext';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444'];

export const Dashboard: React.FC = () => {
  const { theme } = useTheme();
  const pieData = mockModules.map((m, i) => ({ name: m.name, value: m.totalHours }));

  const isDark = theme === 'dark';
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const gridColor = isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)';
  const tooltipBg = isDark ? '#1e293b' : '#ffffff';

  return (
    <div className="space-y-10 pb-16 animate-in">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.1em] text-emerald-600 dark:text-emerald-400">Intern Profile active</span>
          </div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Growth Analytics</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-lg leading-relaxed max-w-2xl">
            You've logged <span className="text-indigo-600 dark:text-indigo-400 font-bold underline decoration-indigo-200 underline-offset-4">8.5h more</span> than last week. Great momentum!
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-2xl px-6 py-2.5 font-bold text-[13px] dark:border-slate-800">Export Stats</Button>
          <Button variant="primary" className="rounded-2xl px-6 py-2.5 font-bold text-[13px] shadow-xl shadow-indigo-600/10">Project Plan</Button>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Output', value: `${stats.totalHours}h`, sub: '+12h this week', icon: Zap, color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-500/10' },
          { label: 'Verified Tasks', value: stats.tasksCompleted, sub: '92% success rate', icon: CheckCircle2, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Module Progress', value: '74%', sub: '2 active sprints', icon: Target, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'Engagement', value: 'High', sub: 'Top 5% performer', icon: TrendingUp, color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-500/10' },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-7 rounded-[2rem] border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all group overflow-hidden relative">
            <div className="flex justify-between items-start mb-6">
               <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center transition-transform group-hover:scale-110`}>
                 <stat.icon size={22} className={stat.color} />
               </div>
               <div className="p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                 <ArrowUpRight size={14} className="text-slate-400" />
               </div>
            </div>
            <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-1.5">{stat.label}</p>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{stat.value}</h3>
            <p className="text-[11px] font-bold text-slate-400 mt-2 flex items-center gap-1.5">
               <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
               {stat.sub}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Output Velocity Chart */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800/50 shadow-sm relative">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="font-black text-slate-900 dark:text-white text-xl tracking-tight">Output Velocity</h3>
              <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-[0.1em]">Daily Work Consistency</p>
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/40">Last 7 Days</span>
            </div>
          </div>
          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="6 6" vertical={false} stroke={gridColor} />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: textColor, fontSize: 11, fontWeight: 700}} 
                  dy={15} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: textColor, fontSize: 11, fontWeight: 600}} 
                />
                <Tooltip 
                  cursor={{fill: isDark ? 'rgba(255,255,255,0.05)' : '#f8fafc', radius: 10}} 
                  contentStyle={{
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                    backgroundColor: tooltipBg,
                    color: isDark ? '#ffffff' : '#000000',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}
                />
                <Bar dataKey="hours" fill="#6366f1" radius={[8, 8, 8, 8]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Breakdown Panel */}
        <div className="lg:col-span-4 flex flex-col gap-8">
           <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex-1">
             <h3 className="font-black text-slate-900 dark:text-white text-xl tracking-tight mb-8">Focus Areas</h3>
             <div className="h-48 relative">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie
                     data={pieData}
                     cx="50%"
                     cy="50%"
                     innerRadius={60}
                     outerRadius={80}
                     paddingAngle={6}
                     dataKey="value"
                     stroke="none"
                   >
                     {pieData.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                     ))}
                   </Pie>
                   <Tooltip 
                     contentStyle={{
                       borderRadius: '12px', 
                       border: 'none', 
                       backgroundColor: tooltipBg,
                       boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                     }}
                   />
                 </PieChart>
               </ResponsiveContainer>
               <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-xl font-black text-slate-900 dark:text-white">156h</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Logged</span>
               </div>
             </div>
             <div className="grid grid-cols-2 gap-3 mt-8">
               {pieData.map((d, i) => (
                 <div key={i} className="flex flex-col p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800/50">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}}></div>
                      <span className="text-[10px] font-black uppercase tracking-tight text-slate-500 truncate">{d.name}</span>
                    </div>
                    <span className="text-sm font-black text-slate-900 dark:text-white">{d.value}h</span>
                 </div>
               ))}
             </div>
           </div>
        </div>
      </div>

      {/* Recent Logs Table */}
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200/50 dark:border-slate-800/50 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100 dark:border-slate-800/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400">
              <Clock size={20} />
            </div>
            <div>
              <h3 className="font-black text-slate-900 dark:text-white text-lg tracking-tight">Recent Proof Points</h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Verified activity logs</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-indigo-600 dark:text-indigo-400 font-bold text-xs">View All</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-800/20 text-[10px] uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500 font-black">
                <th className="px-8 py-5">Task Description</th>
                <th className="px-8 py-5">Project Module</th>
                <th className="px-8 py-5">Current Status</th>
                <th className="px-8 py-5 text-right">Hours</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
              {mockLogs.slice(0, 5).map((log) => (
                <tr key={log.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-all duration-200">
                  <td className="px-8 py-6">
                    <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{log.taskTitle}</p>
                    <p className="text-[12px] text-slate-500 dark:text-slate-400 font-medium truncate max-w-xs md:max-w-md mt-1.5">{log.description}</p>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-indigo-600 dark:text-indigo-400 border border-indigo-100/50 dark:border-indigo-800/30">
                      {log.moduleName}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-2 h-2 rounded-full ${
                        log.status === 'Completed' ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]' : 
                        log.status === 'Blocked' ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.3)]' : 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.3)]'
                      }`}></div>
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{log.status}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <span className="text-sm font-black text-slate-900 dark:text-white">{log.hoursWorked}h</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};