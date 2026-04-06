import { Goal } from './types';

export const INITIAL_GOALS: Goal[] = [
  {
    id: '1',
    title: 'Morning Run',
    description: 'Running 5km every morning to stay fit.',
    type: 'numeric',
    currentValue: 12,
    targetValue: 20,
    unit: 'runs',
    deadline: '2026-05-01',
    color: '#ef4444', // red-500
    category: 'Fitness',
    createdAt: '2026-03-01',
    streak: 5,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Learn TypeScript',
    description: 'Master advanced TS patterns and utility types.',
    type: 'percentage',
    currentValue: 65,
    targetValue: 100,
    unit: '%',
    deadline: '2026-06-15',
    color: '#3b82f6', // blue-500
    category: 'Learning',
    createdAt: '2026-03-05',
    streak: 12,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Reading Habit',
    description: 'Read 12 books this year.',
    type: 'numeric',
    currentValue: 4,
    targetValue: 12,
    unit: 'books',
    deadline: '2026-12-31',
    color: '#10b981', // emerald-500
    category: 'Personal',
    createdAt: '2026-01-10',
    streak: 3,
    lastUpdated: new Date().toISOString(),
  }
];
