import React from 'react';
import { motion } from 'motion/react';
import { Goal } from '../types';
import { Plus, Target, Zap, CheckCircle2, BarChart3 } from 'lucide-react';

interface DashboardHeaderProps {
  goals: Goal[];
  onAddGoal: () => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ goals, onAddGoal }) => {
  const totalProgress = goals.length > 0 
    ? Math.round(goals.reduce((acc, g) => acc + (g.currentValue / g.targetValue), 0) / goals.length * 100)
    : 0;
    
  const completed = goals.filter(g => g.currentValue >= g.targetValue).length;
  const totalStreak = goals.reduce((acc, g) => acc + g.streak, 0);

  return (
    <div className="space-y-8 mb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-display font-bold text-slate-900 tracking-tight">
            Goal Intelligence
          </h1>
          <p className="text-slate-500 font-medium">
            You're <span className="text-brand-600 font-bold">{totalProgress}%</span> closer to your collective vision.
          </p>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onAddGoal}
          className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-semibold shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all w-fit"
        >
          <Plus size={20} />
          Create New Goal
        </motion.button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={<Target className="text-brand-500" />} 
          label="Active Goals" 
          value={goals.length} 
          color="bg-brand-50"
        />
        <StatCard 
          icon={<CheckCircle2 className="text-emerald-500" />} 
          label="Completed" 
          value={completed} 
          color="bg-emerald-50"
        />
        <StatCard 
          icon={<Zap className="text-orange-500" />} 
          label="Total Streaks" 
          value={totalStreak} 
          color="bg-orange-50"
        />
        <StatCard 
          icon={<BarChart3 className="text-purple-500" />} 
          label="Avg. Progress" 
          value={`${totalProgress}%`} 
          color="bg-purple-50"
        />
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }: { icon: React.ReactNode, label: string, value: string | number, color: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass-card p-5 rounded-3xl flex items-center gap-4"
  >
    <div className={cn("p-3 rounded-2xl", color)}>
      {icon}
    </div>
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</p>
      <p className="text-xl font-display font-bold text-slate-900">{value}</p>
    </div>
  </motion.div>
);

import { cn } from '../lib/utils';
