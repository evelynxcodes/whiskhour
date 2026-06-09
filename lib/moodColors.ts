import { MoodType } from './types';

export interface MoodConfig {
  label: string;
  emoji: string;
  color: string;
  lightColor: string;
  textColor: string;
  description: string;
}

export const moodColors: Record<MoodType, MoodConfig> = {
  radiant: {
    label: 'Radiant',
    emoji: '✨',
    color: '#3D9E22',
    lightColor: '#E0EDD8',
    textColor: '#305A28',
    description: 'Joyful and energized',
  },
  good: {
    label: 'Good',
    emoji: '🌿',
    color: '#A8C89A',
    lightColor: '#EBF3E8',
    textColor: '#527A47',
    description: 'Calm and positive',
  },
  okay: {
    label: 'Okay',
    emoji: '☁️',
    color: '#C8B8A2',
    lightColor: '#EDE8E0',
    textColor: '#7A6A58',
    description: 'Neutral, getting by',
  },
  tired: {
    label: 'Tired',
    emoji: '🍵',
    color: '#B8A49A',
    lightColor: '#EAE4DE',
    textColor: '#6A584E',
    description: 'Low energy, need rest',
  },
  stressed: {
    label: 'Stressed',
    emoji: '🌧️',
    color: '#C4A882',
    lightColor: '#ECE4D8',
    textColor: '#7A6044',
    description: 'Overwhelmed or anxious',
  },
  sad: {
    label: 'Sad',
    emoji: '🌙',
    color: '#9AA8B4',
    lightColor: '#DDE3E8',
    textColor: '#4A6070',
    description: 'Down or reflective',
  },
};
