
import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalIcon } from 'lucide-react';

interface DateRangePickerProps {
  startDate: Date | null;
  endDate: Date | null;
  onChange: (start: Date | null, end: Date | null) => void;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({ startDate, endDate, onChange }) => {
  const [viewDate, setViewDate] = useState(new Date());

  const daysInMonth = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    return { firstDay, days, month, year };
  }, [viewDate]);

  const handleDateClick = (day: number) => {
    const selectedDate = new Date(daysInMonth.year, daysInMonth.month, day);
    
    if (!startDate || (startDate && endDate)) {
      onChange(selectedDate, null);
    } else if (selectedDate < startDate) {
      onChange(selectedDate, null);
    } else {
      onChange(startDate, selectedDate);
    }
  };

  const isSelected = (day: number) => {
    const date = new Date(daysInMonth.year, daysInMonth.month, day);
    return startDate?.toDateString() === date.toDateString() || endDate?.toDateString() === date.toDateString();
  };

  const isInRange = (day: number) => {
    if (!startDate || !endDate) return false;
    const date = new Date(daysInMonth.year, daysInMonth.month, day);
    return date > startDate && date < endDate;
  };

  const nextMonth = () => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  const prevMonth = () => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));

  const monthName = viewDate.toLocaleString('default', { month: 'long' });

  return (
    <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm w-full transition-colors duration-300">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
          <CalIcon size={16} className="text-indigo-600" />
          {monthName} {daysInMonth.year}
        </h3>
        <div className="flex gap-1">
          <button onClick={prevMonth} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-slate-400 transition-colors">
            <ChevronLeft size={18} />
          </button>
          <button onClick={nextMonth} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-slate-400 transition-colors">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
          <div key={d} className="text-[10px] font-black text-slate-400 dark:text-slate-500 text-center uppercase py-2">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: daysInMonth.firstDay }).map((_, i) => (
          <div key={`empty-${i}`} className="h-10" />
        ))}
        {Array.from({ length: daysInMonth.days }).map((_, i) => {
          const day = i + 1;
          const selected = isSelected(day);
          const inRange = isInRange(day);
          
          return (
            <button
              key={day}
              onClick={() => handleDateClick(day)}
              className={`h-10 w-full rounded-xl text-sm font-bold transition-all relative flex items-center justify-center
                ${selected ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none z-10' : ''}
                ${inRange ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-none' : ''}
                ${!selected && !inRange ? 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800' : ''}
              `}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-800">
        <div className="space-y-0.5">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date Range</p>
          <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
            {startDate ? startDate.toLocaleDateString() : 'Start'} 
            <span className="mx-2 text-slate-300">→</span>
            {endDate ? endDate.toLocaleDateString() : 'End'}
          </p>
        </div>
        <button 
          onClick={() => onChange(null, null)}
          className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase hover:underline"
        >
          Reset
        </button>
      </div>
    </div>
  );
};
