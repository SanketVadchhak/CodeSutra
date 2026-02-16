import React from 'react';
import { Project, UserProfile } from '../types';
import { ProgressChart } from './ProgressChart';
import { LearningSuggestions } from './LearningSuggestions';
import { WeeklyInsights } from './WeeklyInsights';
import { Code, TrendingUp, Zap } from 'lucide-react';

interface LevelUpDashboardProps {
  history: Project[];
  user: UserProfile;
}

export const LevelUpDashboard: React.FC<LevelUpDashboardProps> = ({ history, user }) => {
  
  // Calculate average rating per language
  const languageStats = history.reduce((acc, curr) => {
    if (!curr.rating) return acc;
    if (!acc[curr.language]) {
      acc[curr.language] = { sum: 0, count: 0 };
    }
    acc[curr.language].sum += curr.rating;
    acc[curr.language].count += 1;
    return acc;
  }, {} as Record<string, { sum: number, count: number }>);

  return (
    <div className="w-full flex flex-col items-center animate-fade-in space-y-8">
        
        {/* Weekly Insights Panel */}
        <WeeklyInsights history={history} />

        <div className="w-full grid md:grid-cols-3 gap-8">
            {/* Main Graph - Spans 2 cols */}
            <div className="md:col-span-2">
                 <ProgressChart history={history} />
            </div>

            {/* Language Breakdown - Spans 1 col */}
            <div className="bg-slate-800 border border-slate-700 rounded-3xl p-6 flex flex-col">
                <div className="flex items-center gap-2 mb-6">
                    <Code className="w-5 h-5 text-emerald-400" />
                    <h3 className="text-white font-bold text-lg">Language Mastery</h3>
                </div>
                
                <div className="flex-1 space-y-4 overflow-y-auto max-h-[300px] pr-2 code-scroll">
                    {Object.keys(languageStats).length === 0 && (
                        <p className="text-slate-500 text-sm text-center italic mt-10">No rated projects yet.</p>
                    )}
                    
                    {Object.entries(languageStats).map(([lang, stat]) => {
                        const avg = (stat.sum / stat.count).toFixed(1);
                        const percent = (parseFloat(avg) / 10) * 100;
                        return (
                            <div key={lang} className="space-y-1">
                                <div className="flex justify-between text-xs font-medium">
                                    <span className="text-slate-300">{lang}</span>
                                    <span className={parseFloat(avg) >= 8 ? 'text-green-400' : 'text-yellow-400'}>{avg}</span>
                                </div>
                                <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full rounded-full transition-all duration-1000 ${parseFloat(avg) >= 8 ? 'bg-emerald-500' : 'bg-yellow-500'}`} 
                                        style={{ width: `${percent}%` }}
                                    ></div>
                                </div>
                                <p className="text-[10px] text-slate-500 text-right">{stat.count} projects</p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>

        {/* AI Learning Section */}
        <div className="w-full">
            <LearningSuggestions history={history} techStack={user.techStack} />
        </div>
    </div>
  );
};
