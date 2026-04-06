import React from 'react';
import { motion } from 'motion/react';
import { Goal } from '../types';
import { cn } from '../lib/utils';
import { Calendar, TrendingUp, Trophy, MoreVertical } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface GoalCardProps {
  goal: Goal;
  onClick?: () => void;
  onDelete?: (e: React.MouseEvent) => void;
}

export const GoalCard: React.FC<GoalCardProps> = ({ goal, onClick, onDelete }) => {
  const progress = Math.min(Math.round((goal.currentValue / goal.targetValue) * 100), 100);
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="glass-card p-6 rounded-3xl cursor-pointer group relative overflow-hidden"
    >
      {/* Background Accent */}
      <div 
        className="absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full opacity-5 blur-3xl"
        style={{ backgroundColor: goal.color }}
      />

      <div className="flex justify-between items-start mb-6">
        <div className="space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 py-0.5 rounded-full bg-slate-100">
            {goal.category}
          </span>
          <h3 className="text-xl font-display font-semibold text-slate-800 group-hover:text-brand-600 transition-colors">
            {goal.title}
          </h3>
        </div>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onDelete?.(e);
          }}
          className="p-2 hover:bg-red-50 rounded-full transition-colors text-slate-400 hover:text-red-500"
        >
          <MoreVertical size={18} />
        </button>
      </div>

      <div className="flex items-end justify-between mb-4">
        <div className="space-y-1">
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-display font-bold text-slate-900">
              {goal.currentValue}
            </span>
            <span className="text-slate-400 font-medium">
              / {goal.targetValue} {goal.unit}
            </span>
          </div>
          <p className="text-sm text-slate-500 line-clamp-1">
            {goal.description}
          </p>
        </div>
        
        <div className="relative w-16 h-16">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <circle
              cx="18" cy="18" r="16"
              fill="none"
              className="stroke-slate-100"
              strokeWidth="3"
            />
            <motion.circle
              cx="18" cy="18" r="16"
              fill="none"
              stroke={goal.color}
              strokeWidth="3"
              strokeDasharray="100 100"
              initial={{ strokeDashoffset: 100 }}
              animate={{ strokeDashoffset: 100 - progress }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-[10px] font-bold text-slate-600">{progress}%</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-6">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, delay: 0.2 }}
          className="h-full rounded-full"
          style={{ backgroundColor: goal.color }}
        />
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-slate-500">
            <TrendingUp size={14} className="text-orange-500" />
            <span className="text-xs font-semibold">{goal.streak} day streak</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <Calendar size={14} />
            <span className="text-xs">{formatDistanceToNow(new Date(goal.deadline))} left</span>
          </div>
        </div>
        
        {progress >= 100 && (
          <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
            <Trophy size={14} />
            <span className="text-[10px] font-bold uppercase">Goal Met</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
