'use client';

import { useState, useEffect } from 'react';
import { MoodType, MoodEntry } from '@/lib/types';
import { getMoodEntries, saveMoodEntry, getTodayKey } from '@/lib/storage';
import { moodColors } from '@/lib/moodColors';
import { Save, Edit3 } from 'lucide-react';

const moods: MoodType[] = ['radiant', 'good', 'okay', 'tired', 'stressed', 'sad'];

interface MoodTrackerProps {
  onSave?: () => void;
}

export default function MoodTracker({ onSave }: MoodTrackerProps) {
  const [selected, setSelected] = useState<MoodType | null>(null);
  const [note, setNote] = useState('');
  const [todayEntry, setTodayEntry] = useState<MoodEntry | null>(null);
  const [editing, setEditing] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const entries = getMoodEntries();
    const today = getTodayKey();
    const existing = entries[today];
    if (existing) {
      setTodayEntry(existing);
      setSelected(existing.mood);
      setNote(existing.note);
    }
    setMounted(true);
  }, []);

  const handleSave = () => {
    if (!selected) return;
    const entry: MoodEntry = {
      date: getTodayKey(),
      mood: selected,
      note,
    };
    saveMoodEntry(entry);
    setTodayEntry(entry);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    onSave?.();
  };

  if (!mounted) {
    return (
      <div className="animate-pulse space-y-3">
        <div className="h-6 w-32 rounded" style={{ backgroundColor: '#EDE4D4' }} />
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-16 rounded-xl" style={{ backgroundColor: '#EDE4D4' }} />
          ))}
        </div>
      </div>
    );
  }

  const showForm = !todayEntry || editing;

  return (
    <div
      className="rounded-2xl p-5"
      style={{ backgroundColor: '#FBF6EE', border: '1px solid #EDE4D4' }}
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="text-lg">🥐</span>
        <h3 className="font-display font-semibold text-base" style={{ color: '#7A6044' }}>
          Evening Shio Pan
        </h3>
        {todayEntry && !editing && (
          <button
            onClick={() => setEditing(true)}
            className="ml-auto p-1.5 rounded-lg transition-all hover:opacity-70"
            style={{ color: '#C4A882' }}
          >
            <Edit3 size={15} />
          </button>
        )}
      </div>

      {!showForm && todayEntry ? (
        <div className="text-center py-4">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-3"
            style={{
              backgroundColor: moodColors[todayEntry.mood].lightColor,
              color: moodColors[todayEntry.mood].textColor,
            }}
          >
            <span className="text-xl">{moodColors[todayEntry.mood].emoji}</span>
            <span className="font-semibold">{moodColors[todayEntry.mood].label}</span>
          </div>
          {todayEntry.note && (
            <p className="text-sm mt-2 italic" style={{ color: '#7A6A58' }}>
              &ldquo;{todayEntry.note}&rdquo;
            </p>
          )}
          <p className="text-xs mt-3" style={{ color: '#C8B8A2' }}>
            Logged today ✓
          </p>
        </div>
      ) : (
        <>
          <p className="text-xs mb-3 font-medium" style={{ color: '#A8B8A2' }}>
            How are you feeling today?
          </p>
          <div className="grid grid-cols-3 gap-2 mb-4">
            {moods.map((mood) => {
              const config = moodColors[mood];
              const isSelected = selected === mood;
              return (
                <button
                  key={mood}
                  onClick={() => setSelected(mood)}
                  className="flex flex-col items-center gap-1 py-3 px-2 rounded-xl transition-all text-center"
                  style={{
                    backgroundColor: isSelected ? config.lightColor : 'white',
                    border: '1.5px solid',
                    borderColor: isSelected ? config.color : '#EDE4D4',
                    transform: isSelected ? 'scale(1.04)' : 'scale(1)',
                  }}
                >
                  <span className="text-xl">{config.emoji}</span>
                  <span
                    className="text-xs font-medium"
                    style={{ color: isSelected ? config.textColor : '#A8B8A2' }}
                  >
                    {config.label}
                  </span>
                </button>
              );
            })}
          </div>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="One thing you're grateful for, or a reflection... 🌸"
            rows={2}
            className="w-full rounded-xl px-4 py-3 text-sm outline-none resize-none mb-3"
            style={{
              backgroundColor: 'white',
              border: '1.5px solid #EDE4D4',
              color: '#2F2F2F',
            }}
          />

          <button
            onClick={handleSave}
            disabled={!selected}
            className="w-full py-3 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-40"
            style={{
              backgroundColor: selected ? '#D9A25F' : '#EDE4D4',
              color: selected ? 'white' : '#A8B8A2',
            }}
          >
            {saved ? (
              <>✓ Saved</>
            ) : (
              <>
                <Save size={15} />
                {editing ? 'Update Reflection' : 'Save Reflection'}
              </>
            )}
          </button>
        </>
      )}
    </div>
  );
}
