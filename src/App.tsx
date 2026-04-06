import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Goal } from './types';
import { INITIAL_GOALS } from './constants';
import { DashboardHeader } from './components/DashboardHeader';
import { GoalCard } from './components/GoalCard';
import { GoalForm } from './components/GoalForm';
import { AnalyticsView } from './components/AnalyticsView';
import { Rocket, Sparkles, Filter, LayoutGrid, List } from 'lucide-react';

export default function App() {
  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem('goal-intelligence-data');
    return saved ? JSON.parse(saved) : INITIAL_GOALS;
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    localStorage.setItem('goal-intelligence-data', JSON.stringify(goals));
  }, [goals]);

  const handleAddGoal = (newGoalData: Omit<Goal, 'id' | 'createdAt' | 'streak' | 'lastUpdated'>) => {
    const newGoal: Goal = {
      ...newGoalData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      streak: 0,
      lastUpdated: new Date().toISOString(),
    };
    setGoals([newGoal, ...goals]);
  };

  const handleUpdateProgress = (id: string) => {
    setGoals(goals.map(g => {
      if (g.id === id) {
        const nextValue = g.currentValue + 1;
        return {
          ...g,
          currentValue: nextValue > g.targetValue ? g.targetValue : nextValue,
          lastUpdated: new Date().toISOString(),
          streak: g.streak + 1
        };
      }
      return g;
    }));
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 px-6 py-4 mb-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-lg shadow-slate-200">
              <Rocket size={20} />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-slate-900">Momentum</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center bg-slate-100 p-1 rounded-xl">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400'}`}
              >
                <LayoutGrid size={18} />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400'}`}
              >
                <List size={18} />
              </button>
            </div>
            <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors">
              <Filter size={20} />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-500 to-purple-500 border-2 border-white shadow-md" />
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6">
        <DashboardHeader goals={goals} onAddGoal={() => setIsFormOpen(true)} />
        
        <AnalyticsView goals={goals} />

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="text-orange-500" size={20} />
            <h2 className="text-xl font-display font-bold text-slate-900">Active Pursuits</h2>
          </div>
          <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">{goals.length} Goals</span>
        </div>

        {goals.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card rounded-[3rem] p-20 flex flex-col items-center justify-center text-center space-y-6"
          >
            <div className="w-24 h-24 bg-brand-50 rounded-full flex items-center justify-center text-brand-500">
              <Target size={48} />
            </div>
            <div className="space-y-2 max-w-md">
              <h3 className="text-2xl font-display font-bold text-slate-900">Your journey starts here</h3>
              <p className="text-slate-500">Create your first goal to begin tracking your progress and building unstoppable momentum.</p>
            </div>
            <button
              onClick={() => setIsFormOpen(true)}
              className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all"
            >
              Define First Goal
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {goals.map((goal) => (
                <GoalCard 
                  key={goal.id} 
                  goal={goal} 
                  onClick={() => handleUpdateProgress(goal.id)}
                  onDelete={() => handleDeleteGoal(goal.id)}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      <GoalForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        onSubmit={handleAddGoal} 
      />

      {/* Motivation Nudge */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
      >
        <div className="bg-slate-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-slate-700/50 backdrop-blur-xl">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-sm font-medium">You're 80% there on "Learn TypeScript" 🚀</span>
        </div>
      </motion.div>
    </div>
  );
}
