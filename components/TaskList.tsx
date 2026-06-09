'use client';

import { useState, useEffect } from 'react';
import { Task, Priority } from '@/lib/types';
import { getTasks, saveTasks } from '@/lib/storage';
import { Plus, Trash2, CheckCircle, Circle, Star } from 'lucide-react';

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTasks(getTasks());
    setMounted(true);
  }, []);

  const addTask = () => {
    if (!newTask.trim()) return;
    const topTaskCount = tasks.filter((t) => t.isTopTask && !t.completed).length;
    const task: Task = {
      id: Date.now().toString(),
      text: newTask.trim(),
      completed: false,
      priority,
      createdAt: new Date().toISOString(),
      isTopTask: topTaskCount < 3,
    };
    const updated = [...tasks, task];
    setTasks(updated);
    saveTasks(updated);
    setNewTask('');
  };

  const toggleTask = (id: string) => {
    const updated = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    setTasks(updated);
    saveTasks(updated);
  };

  const deleteTask = (id: string) => {
    const updated = tasks.filter((t) => t.id !== id);
    setTasks(updated);
    saveTasks(updated);
  };

  const toggleTopTask = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    const topCount = tasks.filter((t) => t.isTopTask && !t.completed && t.id !== id).length;
    if (!task.isTopTask && topCount >= 3) return;
    const updated = tasks.map((t) => (t.id === id ? { ...t, isTopTask: !t.isTopTask } : t));
    setTasks(updated);
    saveTasks(updated);
  };

  if (!mounted) {
    return (
      <div className="animate-pulse space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-12 rounded-xl" style={{ backgroundColor: '#EDE4D4' }} />
        ))}
      </div>
    );
  }

  const topTasks = tasks.filter((t) => t.isTopTask && !t.completed);
  const otherTasks = tasks.filter((t) => !t.isTopTask || t.completed);
  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div>
      {/* Morning Matcha Goals */}
      <div
        className="mb-6 rounded-2xl p-5"
        style={{ backgroundColor: '#E0EDD8', border: '1px solid #94C882' }}
      >
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg">🍵</span>
          <h3 className="font-display font-semibold text-base" style={{ color: '#305A28' }}>
            Morning Matcha Goals
          </h3>
          <span className="ml-auto text-sm font-semibold" style={{ color: '#3D9E22' }}>
            {topTasks.length}/3
          </span>
        </div>

        {topTasks.length === 0 ? (
          <p className="text-sm text-center py-3" style={{ color: '#72A860' }}>
            Add your top 3 intentions for today ✨
          </p>
        ) : (
          <div className="space-y-2">
            {topTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onToggleTop={toggleTopTask}
              />
            ))}
          </div>
        )}
      </div>

      {/* Add Task Form */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="What do you want to accomplish today?"
          className="flex-1 rounded-xl px-4 py-3 text-sm outline-none transition-all focus:ring-2"
          style={{
            backgroundColor: 'white',
            border: '1.5px solid #EDE4D4',
            color: '#2F2F2F',
          }}
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className="rounded-xl px-3 py-3 text-xs font-medium outline-none cursor-pointer"
          style={{
            backgroundColor: 'white',
            border: '1.5px solid #EDE4D4',
            color: '#7A6A58',
          }}
        >
          <option value="high">🔴 High</option>
          <option value="medium">🟢 Med</option>
          <option value="low">🔵 Low</option>
        </select>
        <button
          onClick={addTask}
          className="rounded-xl px-4 py-3 font-medium text-sm transition-all hover:opacity-90 active:scale-95 flex items-center gap-1.5"
          style={{ backgroundColor: '#3D9E22', color: 'white' }}
        >
          <Plus size={16} />
          Add
        </button>
      </div>

      {/* Other Tasks */}
      {otherTasks.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#A8B8A2' }}>
              All Tasks
            </h4>
            {completedCount > 0 && (
              <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: '#E0EDD8', color: '#3D9E22' }}>
                {completedCount} done
              </span>
            )}
          </div>
          {otherTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onToggleTop={toggleTopTask}
            />
          ))}
        </div>
      )}

      {tasks.length === 0 && (
        <div className="text-center py-10" style={{ color: '#C8B8A2' }}>
          <p className="text-4xl mb-3">🌱</p>
          <p className="text-sm">Your task list is empty.</p>
          <p className="text-sm">Start by adding your first intention!</p>
        </div>
      )}
    </div>
  );
}

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onToggleTop: (id: string) => void;
}

function TaskItem({ task, onToggle, onDelete, onToggleTop }: TaskItemProps) {
  const [hovering, setHovering] = useState(false);

  const priorityDot: Record<string, string> = {
    high: '#C8883A',
    medium: '#3D9E22',
    low: '#9AA8B4',
  };

  return (
    <div
      className="flex items-center gap-3 rounded-xl px-4 py-3 transition-all"
      style={{
        backgroundColor: task.completed ? '#F7F4F0' : 'white',
        border: '1.5px solid',
        borderColor: task.completed ? '#EDE4D4' : '#E8E0D4',
      }}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <button
        onClick={() => onToggle(task.id)}
        className="flex-shrink-0 transition-all"
        style={{ color: task.completed ? '#3D9E22' : '#C8B8A2' }}
      >
        {task.completed ? <CheckCircle size={20} /> : <Circle size={20} />}
      </button>

      <span
        className="flex-1 text-sm"
        style={{
          color: task.completed ? '#B8B0A8' : '#2F2F2F',
          textDecoration: task.completed ? 'line-through' : 'none',
        }}
      >
        {task.text}
      </span>

      <span
        className="w-2 h-2 rounded-full flex-shrink-0"
        style={{ backgroundColor: priorityDot[task.priority] }}
      />

      {hovering && !task.completed && (
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={() => onToggleTop(task.id)}
            title={task.isTopTask ? 'Remove from top goals' : 'Add to top goals'}
            className="p-1 rounded-lg transition-all hover:opacity-80"
            style={{ color: task.isTopTask ? '#D9A25F' : '#C8B8A2' }}
          >
            <Star size={15} fill={task.isTopTask ? '#D9A25F' : 'none'} />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1 rounded-lg transition-all hover:opacity-80"
            style={{ color: '#C8B8A2' }}
          >
            <Trash2 size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
