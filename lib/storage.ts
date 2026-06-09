import { AppData, MoodEntry, Task } from './types';

const STORAGE_KEY = 'dailybrewbake_v1';

const defaultData: AppData = { tasks: [], moods: {} };

export function getAppData(): AppData {
  if (typeof window === 'undefined') return defaultData;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AppData) : defaultData;
  } catch {
    return defaultData;
  }
}

function saveAppData(data: AppData): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getTodayKey(): string {
  return new Date().toISOString().split('T')[0];
}

export function getTasks(): Task[] {
  return getAppData().tasks;
}

export function saveTasks(tasks: Task[]): void {
  const data = getAppData();
  saveAppData({ ...data, tasks });
}

export function getMoodEntries(): Record<string, MoodEntry> {
  return getAppData().moods;
}

export function saveMoodEntry(entry: MoodEntry): void {
  const data = getAppData();
  data.moods[entry.date] = entry;
  saveAppData(data);
}

export function getTaskStreak(): number {
  const data = getAppData();
  const today = new Date();
  let streak = 0;

  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    const dayTasks = data.tasks.filter(
      (t) => t.createdAt.startsWith(key) && t.completed
    );
    if (dayTasks.length > 0) {
      streak++;
    } else if (i > 0) {
      break;
    }
  }
  return streak;
}

export function getMoodStreak(): number {
  const data = getAppData();
  const today = new Date();
  let streak = 0;

  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    if (data.moods[key]) {
      streak++;
    } else if (i > 0) {
      break;
    }
  }
  return streak;
}
