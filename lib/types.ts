export type MoodType = 'radiant' | 'good' | 'okay' | 'tired' | 'stressed' | 'sad';
export type Priority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  createdAt: string;
  isTopTask: boolean;
}

export interface MoodEntry {
  date: string;
  mood: MoodType;
  note: string;
}

export interface AppData {
  tasks: Task[];
  moods: Record<string, MoodEntry>;
}
