import React, { useState } from 'react';
import { Plus, X, RotateCcw, Code, Layers } from 'lucide-react';
import { TECH_STACKS, TECH_ICONS, TECH_COLORS } from '../constants';

interface TechStackManagerProps {
  activeStack: string[];
  hiddenStack: string[];
  onUpdateStack: (active: string[], hidden: string[]) => void;
  stackBadge?: string; // e.g. "Full Stack Dev"
}

export const TechStackManager: React.FC<TechStackManagerProps> = ({ activeStack, hiddenStack, onUpdateStack, stackBadge }) => {
  const [isAdding, setIsAdding] = useState(false);

  const handleDeactivate = (tech: string) => {
    onUpdateStack(
        activeStack.filter(t => t !== tech),
        [...hiddenStack, tech]
    );
  };

  const handleReactivate = (tech: string) => {
    onUpdateStack(
        [...activeStack, tech],
        hiddenStack.filter(t => t !== tech)
    );
  };

  const handleAdd = (tech: string) => {
    if (!activeStack.includes(tech) && !hiddenStack.includes(tech)) {
        onUpdateStack([...activeStack, tech], hiddenStack);
    } else if (hiddenStack.includes(tech)) {
        handleReactivate(tech);
    }
    setIsAdding(false);
  };

  const availableTechs = TECH_STACKS.filter(t => !activeStack.includes(t) && !hiddenStack.includes(t));

  return (
    <div className="w-full max-w-4xl mx-auto mb-6 flex flex-col gap-4 animate-fade-in relative z-20">
        
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-400 text-sm font-bold uppercase tracking-wider">
                <Code className="w-4 h-4" /> Your Tech Stack
            </div>
            
            {stackBadge && (
                <div className="flex items-center gap-2 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 px-3 py-1 rounded-full text-xs font-bold text-indigo-300 shadow-[0_0_10px_rgba(99,102,241,0.2)]">
                    <Layers className="w-3 h-3" />
                    {stackBadge} Detected
                </div>
            )}
        </div>
        
        <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4 md:p-6 min-h-[100px] shadow-inner">
            <div className="flex flex-wrap items-stretch gap-3">
                
                {/* Active Stack Cards */}
                {activeStack.map(tech => {
                    const color = TECH_COLORS[tech] || '#94a3b8'; // Default slate-400
                    return (
                        <div 
                            key={tech} 
                            className="group relative flex flex-col items-center justify-center gap-2 bg-slate-800 border w-24 h-24 rounded-xl transition-all duration-300 hover:bg-slate-750 hover:shadow-lg hover:-translate-y-1 overflow-hidden"
                            style={{ 
                                borderColor: `${color}40`, // 25% opacity border
                                boxShadow: `0 4px 6px -1px ${color}10` // Subtle colored shadow
                            }}
                        >
                            {/* Glow Effect on Hover */}
                            <div 
                                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
                                style={{ background: `radial-gradient(circle at center, ${color}, transparent)` }}
                            ></div>

                            <i 
                                className={`${TECH_ICONS[tech] || 'devicon-devicon-plain'} text-3xl transition-colors duration-300`}
                                style={{ color: color }} 
                            ></i>
                            <span 
                                className="text-[10px] font-bold text-center leading-tight px-1 z-10 transition-colors"
                                style={{ color: '#e2e8f0' }} // Keep text readable
                            >
                                {tech}
                            </span>
                            
                            <button 
                                onClick={() => handleDeactivate(tech)}
                                className="absolute -top-1 -right-1 bg-slate-900 border border-slate-700 rounded-full p-1 text-slate-500 hover:text-red-400 hover:border-red-500 opacity-0 group-hover:opacity-100 transition-all z-10"
                                title="Disable challenges"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </div>
                    );
                })}

                {/* Add New Button (Card Style) */}
                <div className="relative h-24">
                     <button 
                        onClick={() => setIsAdding(!isAdding)}
                        className={`
                            flex flex-col items-center justify-center gap-2 bg-slate-900/50 border border-dashed border-slate-700 w-24 h-24 rounded-xl text-slate-500 hover:text-white hover:border-slate-500 transition-all
                            ${isAdding ? 'border-indigo-500 text-indigo-400 bg-indigo-500/10' : ''}
                        `}
                    >
                        <Plus className="w-8 h-8" />
                        <span className="text-[10px] font-bold">Add Tech</span>
                    </button>

                     {isAdding && (
                        <>
                            <div className="fixed inset-0 z-40" onClick={() => setIsAdding(false)}></div>
                            <div className="absolute top-full left-0 mt-2 w-48 max-h-60 overflow-y-auto bg-slate-900 border border-slate-700 rounded-xl shadow-xl z-50 code-scroll p-2">
                                {availableTechs.length === 0 ? (
                                    <div className="p-2 text-xs text-slate-500 text-center">No more tech!</div>
                                ) : (
                                    availableTechs.map(tech => (
                                        <button
                                            key={tech}
                                            onClick={() => handleAdd(tech)}
                                            className="w-full text-left px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-colors flex items-center gap-2 group"
                                        >
                                            <i 
                                                className={`${TECH_ICONS[tech] || 'devicon-devicon-plain'} text-base opacity-70 group-hover:opacity-100 transition-opacity`}
                                                style={{ color: TECH_COLORS[tech] }}
                                            ></i>
                                            {tech}
                                        </button>
                                    ))
                                )}
                            </div>
                        </>
                    )}
                </div>

                {/* Hidden Stack (Compact) */}
                {hiddenStack.length > 0 && (
                     <div className="flex flex-col justify-center gap-2 pl-4 ml-2 border-l border-slate-700/50">
                        {hiddenStack.map(tech => (
                             <div 
                                key={tech} 
                                className="group flex items-center gap-2 text-slate-600 text-xs font-mono transition-colors hover:text-slate-400"
                            >
                                <span className="line-through decoration-slate-700">{tech}</span>
                                <button 
                                    onClick={() => handleReactivate(tech)}
                                    className="text-slate-700 hover:text-green-500 transition-colors"
                                    title="Re-enable"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            </div>
                        ))}
                     </div>
                )}
            </div>
        </div>
    </div>
  );
};