'use client';

import { useState, useEffect } from 'react';
import { MoodEntry } from '@/lib/types';
import { getMoodEntries } from '@/lib/storage';
import { moodColors } from '@/lib/moodColors';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function MoodCalendar() {
  const [entries, setEntries] = useState<Record<string, MoodEntry>>({});
  const [currentDate, setCurrentDate] = useState(new Date());
  const [tooltip, setTooltip] = useState<{ key: string; x: number; y: number } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setEntries(getMoodEntries());
    setMounted(true);

    const handler = () => setEntries(getMoodEntries());
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date().toISOString().split('T')[0];

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  const cells: (number | null)[] = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  while (cells.length % 7 !== 0) cells.push(null);

  if (!mounted) {
    return (
      <div className="animate-pulse">
        <div className="h-6 w-40 rounded mb-4" style={{ backgroundColor: '#EDE4D4' }} />
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 35 }).map((_, i) => (
            <div key={i} className="h-9 rounded-lg" style={{ backgroundColor: '#EDE4D4' }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <span className="text-lg">📅</span>
          <h3 className="font-display font-semibold text-base" style={{ color: '#2F2F2F' }}>
            Mood Calendar
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={prevMonth}
            className="p-1.5 rounded-lg transition-all hover:opacity-70"
            style={{ color: '#A8B8A2' }}
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-sm font-medium min-w-[130px] text-center" style={{ color: '#7A6A58' }}>
            {monthName}
          </span>
          <button
            onClick={nextMonth}
            className="p-1.5 rounded-lg transition-all hover:opacity-70"
            style={{ color: '#A8B8A2' }}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Weekday labels */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((d) => (
          <div
            key={d}
            className="text-center text-xs font-semibold py-1"
            style={{ color: '#C8B8A2' }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-1 relative">
        {cells.map((day, idx) => {
          if (!day) return <div key={idx} />;

          const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const entry = entries[dateKey];
          const isToday = dateKey === today;
          const isFuture = dateKey > today;
          const config = entry ? moodColors[entry.mood] : null;

          return (
            <div
              key={idx}
              className="relative flex items-center justify-center aspect-square rounded-lg text-xs font-medium cursor-default transition-all"
              style={{
                backgroundColor: config ? config.color : isFuture ? 'transparent' : '#F7F4F0',
                color: config ? 'white' : isFuture ? '#E0D8D0' : '#A8B0A8',
                border: isToday ? '2px solid #D9A25F' : '2px solid transparent',
                opacity: isFuture ? 0.4 : 1,
              }}
              onMouseEnter={(e) => {
                if (entry) {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setTooltip({ key: dateKey, x: rect.left, y: rect.top });
                }
              }}
              onMouseLeave={() => setTooltip(null)}
            >
              {entry ? moodColors[entry.mood].emoji : day}
            </div>
          );
        })}
      </div>

      {/* Tooltip */}
      {tooltip && entries[tooltip.key] && (
        <div
          className="fixed z-50 px-3 py-2 rounded-xl shadow-lg text-sm pointer-events-none"
          style={{
            left: tooltip.x,
            top: tooltip.y - 70,
            backgroundColor: 'white',
            border: '1px solid #EDE4D4',
            color: '#2F2F2F',
            minWidth: '160px',
          }}
        >
          <div className="flex items-center gap-1.5 font-semibold mb-0.5">
            <span>{moodColors[entries[tooltip.key].mood].emoji}</span>
            <span>{moodColors[entries[tooltip.key].mood].label}</span>
          </div>
          {entries[tooltip.key].note && (
            <p className="text-xs italic" style={{ color: '#7A6A58' }}>
              &ldquo;{entries[tooltip.key].note}&rdquo;
            </p>
          )}
          <p className="text-xs mt-1" style={{ color: '#C8B8A2' }}>{tooltip.key}</p>
        </div>
      )}

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-5 pt-4" style={{ borderTop: '1px solid #EDE4D4' }}>
        {(['radiant', 'good', 'okay', 'tired', 'stressed', 'sad'] as const).map((mood) => (
          <div key={mood} className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: moodColors[mood].color }} />
            <span className="text-xs" style={{ color: '#A8B0A8' }}>{moodColors[mood].label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
