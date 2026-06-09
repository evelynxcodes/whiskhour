'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import TaskList from '@/components/TaskList';
import MoodTracker from '@/components/MoodTracker';
import DailyQuote from '@/components/DailyQuote';
import MoodCalendar from '@/components/MoodCalendar';
import StreakBadge from '@/components/StreakBadge';
import { getTaskStreak, getMoodStreak, getTodayKey, getMoodEntries } from '@/lib/storage';
import { moodColors } from '@/lib/moodColors';

export default function Dashboard() {
  const [taskStreak, setTaskStreak] = useState(0);
  const [moodStreak, setMoodStreak] = useState(0);
  const [todayMood, setTodayMood] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  const refreshData = () => {
    setTaskStreak(getTaskStreak());
    setMoodStreak(getMoodStreak());
    const entries = getMoodEntries();
    const todayEntry = entries[getTodayKey()];
    setTodayMood(todayEntry ? todayEntry.mood : null);
  };

  useEffect(() => {
    refreshData();
    setMounted(true);
  }, []);

  const today = new Date();
  const greeting = (() => {
    const hour = today.getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  })();

  const moodConfig = todayMood ? moodColors[todayMood as keyof typeof moodColors] : null;

  return (
    <div style={{ backgroundColor: '#FAF7F2', minHeight: '100vh' }}>
      <Navigation />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-1" style={{ color: '#2F2F2F' }}>
                {greeting} 🌿
              </h1>
              <p className="text-sm" style={{ color: '#A8B8A2' }}>
                {today.toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>

            {mounted && (
              <div className="flex flex-col gap-2 sm:items-end">
                <StreakBadge taskStreak={taskStreak} moodStreak={moodStreak} />
                {moodConfig && (
                  <div
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: moodConfig.lightColor, color: moodConfig.textColor }}
                  >
                    <span>{moodConfig.emoji}</span>
                    <span>Feeling {moodConfig.label} today</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-5">
          {/* Tasks - wider */}
          <div
            className="lg:col-span-3 rounded-2xl p-6"
            style={{ backgroundColor: 'white', border: '1px solid #EDE4D4', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
          >
            <div className="flex items-center gap-2 mb-5">
              <h2 className="font-display font-bold text-xl" style={{ color: '#2F2F2F' }}>
                Today&apos;s Tasks
              </h2>
            </div>
            <TaskList />
          </div>

          {/* Right column */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <DailyQuote />
            <MoodTracker onSave={refreshData} />
          </div>
        </div>

        {/* Mood Calendar */}
        <div
          className="rounded-2xl p-6"
          style={{ backgroundColor: 'white', border: '1px solid #EDE4D4', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
        >
          <MoodCalendar />
        </div>

        {/* Footer hint */}
        <p className="text-center text-xs mt-8" style={{ color: '#D9C8B8' }}>
          Your data is saved locally in your browser · Daily Brew &amp; Bake 🍵
        </p>
      </div>
    </div>
  );
}
