import React from 'react';
import { UserStats } from '../types';
import { Flame, Trophy, Zap, ShieldAlert, Heart } from 'lucide-react';
import { XP_PER_LEVEL } from '../constants';

interface StatsProps {
  stats: UserStats;
}

export const Stats: React.FC<StatsProps> = ({ stats }) => {
  const progressToNextLevel = (stats.xp % XP_PER_LEVEL) / XP_PER_LEVEL * 100;
  
  const getRiskColor = (risk: string) => {
      switch(risk) {
          case 'low': return 'text-green-500';
          case 'medium': return 'text-yellow-500';
          case 'high': return 'text-orange-500';
          case 'critical': return 'text-red-600 animate-pulse';
          default: return 'text-green-500';
      }
  };

  // Determine weakness logic
  const hasWeaknessData = Object.values(stats.weaknessProfile).some(v => v > 0);
  const topWeakness = hasWeaknessData 
    ? Object.entries(stats.weaknessProfile).sort((a,b) => b[1] - a[1])[0][0].replace(/([A-Z])/g, ' $1').trim()
    : "Not Known";

  return (
    <div className="w-full max-w-4xl mx-auto mb-8 space-y-4 animate-fade-in">
      
      {/* XP Bar */}
      <div className="bg-slate-800/80 backdrop-blur border border-slate-700 p-4 rounded-2xl relative overflow-hidden shadow-lg group">
          <div className="flex justify-between items-end mb-2 relative z-10">
              <div className="flex items-baseline gap-2">
                  <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Level {stats.level}</span>
                  <span className="text-white font-bold font-mono text-lg">{stats.xp} XP</span>
              </div>
              <span className="text-slate-500 text-xs font-mono">{Math.round(XP_PER_LEVEL - (stats.xp % XP_PER_LEVEL))} XP to Next Lvl</span>
          </div>
          <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden relative z-10 box-border border border-slate-700/50">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-1000 relative"
                style={{ width: `${progressToNextLevel}%` }}
              >
                  {/* Shimmer effect */}
                  <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
              </div>
          </div>
          {/* Background Glow */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/20 blur-3xl rounded-full pointer-events-none group-hover:bg-indigo-500/30 transition-colors"></div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Streak with Risk Heart */}
        <div className="bg-slate-800/60 border border-slate-700 p-4 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group hover:border-orange-500/30 transition-colors">
            <div className={`absolute top-2 right-2 ${getRiskColor(stats.streakRisk)} opacity-80`}>
                <Heart className="w-3 h-3 fill-current" />
            </div>
            <div className="flex items-center gap-2 text-orange-400 mb-1">
                <Flame className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="font-semibold uppercase text-xs tracking-wider">Streak</span>
            </div>
            <span className="text-3xl font-bold text-white tracking-tight">{stats.streak}</span>
            <span className="text-[10px] text-slate-500 mt-1 uppercase">
                Risk: <span className={getRiskColor(stats.streakRisk)}>{stats.streakRisk}</span>
            </span>
        </div>

        <div className="bg-slate-800/60 border border-slate-700 p-4 rounded-2xl flex flex-col items-center justify-center group hover:border-yellow-500/30 transition-colors">
          <div className="flex items-center gap-2 text-yellow-400 mb-1">
              <Trophy className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="font-semibold uppercase text-xs tracking-wider">Completed</span>
          </div>
          <span className="text-3xl font-bold text-white tracking-tight">{stats.totalCompleted}</span>
        </div>

        <div className="bg-slate-800/60 border border-slate-700 p-4 rounded-2xl flex flex-col items-center justify-center group hover:border-cyan-500/30 transition-colors">
          <div className="flex items-center gap-2 text-cyan-400 mb-1">
              <Zap className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="font-semibold uppercase text-xs tracking-wider">Skill Idx</span>
          </div>
          <span className="text-3xl font-bold text-white tracking-tight">{Math.round(stats.skillIndex)}</span>
        </div>

        <div className="bg-slate-800/60 border border-slate-700 p-4 rounded-2xl flex flex-col items-center justify-center group hover:border-red-500/30 transition-colors">
          <div className="flex items-center gap-2 text-red-400 mb-1">
              <ShieldAlert className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="font-semibold uppercase text-xs tracking-wider">Weakness</span>
          </div>
          <span className={`text-xs text-center mt-2 font-medium px-2 py-0.5 rounded-full ${hasWeaknessData ? 'bg-red-500/10 text-red-300' : 'text-slate-500 italic'}`}>
              {topWeakness}
          </span>
        </div>
      </div>
    </div>
  );
};
