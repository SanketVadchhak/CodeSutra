import React from 'react';
import { SkillNode } from '../types';
import { SKILL_TREE } from '../constants';
import { Lock, CheckCircle, Unlock, Info } from 'lucide-react';

interface SkillTreeProps {
  level: number;
  unlockedSkills: string[];
}

export const SkillTree: React.FC<SkillTreeProps> = ({ level, unlockedSkills }) => {
  return (
    <div className="w-full animate-fade-in">
        <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Skill Mastery Tree</h2>
            <p className="text-slate-400 text-sm">Unlock nodes by leveling up and completing specific challenges.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
            {SKILL_TREE.map((node, index) => {
                const isMastered = unlockedSkills.includes(node.id);
                // Simple logic: Unlocked if level requirement met
                const isUnlocked = level >= node.requiredLevel; 
                const status = isMastered ? 'mastered' : (isUnlocked ? 'unlocked' : 'locked');

                return (
                    <div 
                        key={node.id}
                        className={`
                            relative p-6 rounded-2xl border transition-all duration-300 overflow-hidden
                            flex flex-col items-center text-center gap-3 group
                            ${status === 'mastered' ? 'bg-indigo-900/30 border-indigo-500 shadow-lg shadow-indigo-500/20' : ''}
                            ${status === 'unlocked' ? 'bg-slate-800 border-slate-600 hover:border-slate-400' : ''}
                            ${status === 'locked' ? 'bg-slate-900/50 border-slate-800 opacity-70 grayscale' : ''}
                        `}
                    >
                        {/* Hover Overlay with Instructions */}
                        <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                            <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                                <Info className="w-4 h-4 text-blue-400" />
                                {status === 'locked' ? 'How to Unlock' : 'How to Master'}
                            </h4>
                            <p className="text-sm text-slate-300">
                                {status === 'locked' 
                                    ? `Reach Level ${node.requiredLevel} to unlock this skill node.` 
                                    : status === 'unlocked'
                                        ? `Complete 3 challenges in "${node.category}" with >8 score.`
                                        : 'Skill Mastered! You are a pro.'
                                }
                            </p>
                        </div>

                        <div className={`
                            w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-2
                            ${status === 'mastered' ? 'bg-indigo-500 text-white' : 'bg-slate-700 text-slate-400'}
                        `}>
                            {status === 'locked' ? <Lock className="w-6 h-6" /> : node.icon}
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-white">{node.label}</h3>
                            <p className="text-xs text-slate-400">{node.description}</p>
                        </div>

                        <div className="mt-2 text-xs font-mono font-medium">
                            {status === 'mastered' && <span className="text-green-400 flex items-center gap-1"><CheckCircle className="w-3 h-3"/> Mastered</span>}
                            {status === 'unlocked' && <span className="text-blue-400 flex items-center gap-1"><Unlock className="w-3 h-3"/> Available</span>}
                            {status === 'locked' && <span className="text-red-400">Lvl {node.requiredLevel} Req.</span>}
                        </div>

                        {/* Connector Line (Visual only for vertical grid) */}
                        {index < SKILL_TREE.length - 1 && (
                            <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-slate-700 z-0 transform translate-x-1/2" />
                        )}
                    </div>
                );
            })}
        </div>
    </div>
  );
};
