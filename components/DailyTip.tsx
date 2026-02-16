import React, { useState, useEffect } from 'react';
import { Lightbulb, RefreshCw, Quote } from 'lucide-react';
import { DAILY_TIPS } from '../constants';

export const DailyTip: React.FC = () => {
  const [tipIndex, setTipIndex] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    // Pick a random tip on mount based on day of year to be "Daily"
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
    setTipIndex(dayOfYear % DAILY_TIPS.length);
  }, []);

  const nextTip = () => {
    setFade(true);
    setTimeout(() => {
        setTipIndex((prev) => (prev + 1) % DAILY_TIPS.length);
        setFade(false);
    }, 300);
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-8 animate-fade-in relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-2xl blur-xl transition-all opacity-50 group-hover:opacity-75"></div>
        <div className="relative bg-slate-800/60 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center gap-4 hover:border-indigo-500/30 transition-colors">
            
            <div className="p-3 bg-indigo-500/20 rounded-xl text-indigo-400 shrink-0">
                <Lightbulb className="w-6 h-6" />
            </div>

            <div className="flex-1">
                <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1 flex items-center gap-2">
                    Daily Wisdom
                </h3>
                <p className={`text-slate-200 text-lg font-medium italic transition-opacity duration-300 ${fade ? 'opacity-0' : 'opacity-100'}`}>
                    "{DAILY_TIPS[tipIndex]}"
                </p>
            </div>

            <button 
                onClick={nextTip}
                className="self-end md:self-auto text-slate-500 hover:text-white p-2 rounded-full hover:bg-slate-700/50 transition-all"
                title="Next Tip"
            >
                <RefreshCw className="w-4 h-4" />
            </button>
        </div>
    </div>
  );
};
