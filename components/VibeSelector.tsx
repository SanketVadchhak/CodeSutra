import React from 'react';
import { Vibe } from '../types';
import { VIBES } from '../constants';

interface VibeSelectorProps {
  onSelect: (vibe: Vibe) => void;
  disabled: boolean;
}

export const VibeSelector: React.FC<VibeSelectorProps> = ({ onSelect, disabled }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-2xl mx-auto">
      {VIBES.map((vibe) => (
        <button
          key={vibe.id}
          onClick={() => onSelect(vibe)}
          disabled={disabled}
          style={{ '--vibe-glow': vibe.glowHex } as React.CSSProperties}
          className={`
            group relative p-6 rounded-2xl border border-slate-700 bg-slate-800 
            hover:border-slate-500 hover:bg-slate-750 transition-all duration-300
            disabled:opacity-50 disabled:cursor-not-allowed
            flex flex-col items-center justify-center gap-3 shadow-lg
          `}
        >
          <div className={`
            absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300
            ${vibe.color}
          `}></div>

          {vibe.icon ? (
            React.createElement(vibe.icon, {
              className: `w-10 h-10 md:w-12 md:h-12 ${vibe.textColor} group-hover:text-white transition-all duration-300 group-hover:drop-shadow-[0_0_15px_var(--vibe-glow)]`
            })
          ) : (
            <span className={`text-4xl md:text-5xl transform group-hover:scale-110 transition-transform duration-300 ${vibe.textColor} group-hover:text-white group-hover:drop-shadow-[0_0_15px_var(--vibe-glow)]`}>
              {vibe.emoji}
            </span>
          )}
          <span className={`font-medium ${vibe.textColor} group-hover:text-white transition-colors duration-300`}>
            {vibe.label}
          </span>
        </button>
      ))}
    </div>
  );
};
