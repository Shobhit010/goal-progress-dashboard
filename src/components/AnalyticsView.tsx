import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Goal } from '../types';

interface AnalyticsViewProps {
  goals: Goal[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ goals }) => {
  // Mock data for trends
  const data = [
    { name: 'Mon', progress: 40 },
    { name: 'Tue', progress: 45 },
    { name: 'Wed', progress: 52 },
    { name: 'Thu', progress: 48 },
    { name: 'Fri', progress: 61 },
    { name: 'Sat', progress: 75 },
    { name: 'Sun', progress: 80 },
  ];

  return (
    <div className="glass-card p-8 rounded-[2.5rem] mb-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900">Consistency Trends</h2>
          <p className="text-slate-500">Visualizing your momentum over the last 7 days.</p>
        </div>
        <div className="flex gap-2">
          <span className="flex items-center gap-2 px-3 py-1 bg-brand-50 text-brand-600 rounded-full text-xs font-bold">
            <div className="w-2 h-2 rounded-full bg-brand-500" />
            Active Progress
          </span>
        </div>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                borderRadius: '16px', 
                border: 'none', 
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
              }}
            />
            <Area 
              type="monotone" 
              dataKey="progress" 
              stroke="#0ea5e9" 
              strokeWidth={4}
              fillOpacity={1} 
              fill="url(#colorProgress)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
