import React from 'react';
import { Badge } from '../types';
import { AVAILABLE_BADGES } from '../constants';
import { Medal, Lock, X } from 'lucide-react';

interface BadgeModalProps {
  unlockedBadges: Badge[];
  onClose: () => void;
}

export const BadgeModal: React.FC<BadgeModalProps> = ({ unlockedBadges, onClose }) => {
  const unlockedIds = new Set(unlockedBadges.map(b => b.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
        <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-slate-700 bg-slate-800/50">
                <div className="flex items-center gap-3">
                    <div className="bg-purple-500/20 p-2 rounded-xl">
                        <Medal className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">Your Badge Collection</h2>
                        <p className="text-slate-400 text-sm">Unlock badges by completing milestones.</p>
                    </div>
                </div>
                <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                    <X className="w-6 h-6" />
                </button>
            </div>

            <div className="overflow-y-auto p-6 grid grid-cols-2 md:grid-cols-3 gap-4">
                {AVAILABLE_BADGES.map((badge) => {
                    const isUnlocked = unlockedIds.has(badge.id);
                    return (
                        <div 
                            key={badge.id} 
                            className={`
                                relative p-4 rounded-xl border flex flex-col items-center text-center gap-3 transition-all duration-300 group
                                ${isUnlocked 
                                    ? 'bg-slate-800 border-purple-500/50 shadow-lg shadow-purple-900/10' 
                                    : 'bg-slate-900 border-slate-800 opacity-60'
                                }
                            `}
                        >
                            <div className={`
                                text-4xl mb-1 transition-transform duration-300 group-hover:scale-110
                                ${!isUnlocked && 'grayscale opacity-50'}
                            `}>
                                {badge.icon}
                            </div>
                            
                            <div>
                                <h3 className={`font-bold text-sm ${isUnlocked ? 'text-white' : 'text-slate-500'}`}>
                                    {badge.label}
                                </h3>
                                {!isUnlocked && <span className="text-[10px] text-red-400 font-mono flex justify-center items-center gap-1 mt-1"><Lock className="w-3 h-3" /> Locked</span>}
                            </div>

                            {/* Tooltip Overlay on Hover */}
                            <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-[2px] rounded-xl flex items-center justify-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                <p className="text-xs text-slate-300 font-medium">
                                    {badge.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    </div>
  );
};
