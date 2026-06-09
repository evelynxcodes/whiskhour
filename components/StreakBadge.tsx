interface StreakBadgeProps {
  taskStreak: number;
  moodStreak: number;
}

function getBadge(streak: number, type: 'task' | 'mood'): { label: string; emoji: string; color: string; bg: string } | null {
  if (streak === 0) return null;

  if (type === 'task') {
    if (streak >= 30) return { label: `${streak}-Day Matcha Master`, emoji: '🏆', color: '#305A28', bg: '#DCE9D8' };
    if (streak >= 14) return { label: `${streak}-Day Matcha Streak`, emoji: '🍵', color: '#3D7030', bg: '#E0EDD8' };
    if (streak >= 7) return { label: 'Golden Matcha Week', emoji: '🌿', color: '#4A8438', bg: '#E0EDD8' };
    if (streak >= 3) return { label: `${streak}-Day Matcha Streak`, emoji: '✨', color: '#3D9E22', bg: '#EBF3E8' };
    return { label: `${streak}-Day Streak`, emoji: '🌱', color: '#72A860', bg: '#F0F5EE' };
  }

  if (type === 'mood') {
    if (streak >= 30) return { label: `${streak}-Day Reflection Master`, emoji: '🏆', color: '#7A6044', bg: '#ECE4D8' };
    if (streak >= 14) return { label: `${streak}-Day Shio Pan Streak`, emoji: '🥐', color: '#8A7050', bg: '#EDE6DC' };
    if (streak >= 7) return { label: 'Golden Shio Week', emoji: '✨', color: '#9A8060', bg: '#F0E8DA' };
    if (streak >= 3) return { label: `${streak}-Day Reflection Streak`, emoji: '🌙', color: '#C4A882', bg: '#F3EDE2' };
    return { label: `${streak}-Day Streak`, emoji: '🌸', color: '#D9A25F', bg: '#F7F0E4' };
  }

  return null;
}

export default function StreakBadge({ taskStreak, moodStreak }: StreakBadgeProps) {
  const taskBadge = getBadge(taskStreak, 'task');
  const moodBadge = getBadge(moodStreak, 'mood');

  if (!taskBadge && !moodBadge) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {taskBadge && (
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
          style={{ backgroundColor: taskBadge.bg, color: taskBadge.color }}
        >
          <span>{taskBadge.emoji}</span>
          <span>{taskBadge.label}</span>
        </div>
      )}
      {moodBadge && (
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
          style={{ backgroundColor: moodBadge.bg, color: moodBadge.color }}
        >
          <span>{moodBadge.emoji}</span>
          <span>{moodBadge.label}</span>
        </div>
      )}
    </div>
  );
}
