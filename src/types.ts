export type GoalType = 'percentage' | 'numeric' | 'time';

export interface Goal {
  id: string;
  title: string;
  description?: string;
  type: GoalType;
  currentValue: number;
  targetValue: number;
  unit: string; // e.g., '%', 'km', 'hours', 'books'
  deadline: string;
  color: string;
  category: string;
  createdAt: string;
  streak: number;
  lastUpdated: string;
}

export interface ProgressLog {
  id: string;
  goalId: string;
  value: number;
  timestamp: string;
  note?: string;
}

export interface DashboardStats {
  totalGoals: number;
  completedGoals: number;
  averageProgress: number;
  activeStreaks: number;
}
