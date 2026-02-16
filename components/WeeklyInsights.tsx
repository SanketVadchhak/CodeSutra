import React, { useState } from 'react';
import { Project, WeeklyInsight } from '../types';
import { generateWeeklyInsights } from '../services/geminiService';
import { Sparkles, Calendar, TrendingUp, AlertCircle, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';

interface WeeklyInsightsProps {
  history: Project[];
}

export const WeeklyInsights: React.FC<WeeklyInsightsProps> = ({ history }) => {
  const [insight, setInsight] = useState<WeeklyInsight | null>(null);
  const [loading, setLoading] = useState(false);

  // Filter local count for display before generation
  const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
  const weeklyCount = history.filter(p => p.timestamp > sevenDaysAgo && p.rating !== undefined).length;

  const handleGenerate = async () => {
    setLoading(true);
    try {
        const result = await generateWeeklyInsights(history);
        setInsight(result);
    } catch (e) {
        console.error("Failed to generate weekly insights", e);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-8 animate-fade-in">
        {!insight ? (
            <div className="bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-400">
                        <Calendar className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white">Weekly Report Card</h3>
                        <p className="text-slate-400 text-sm">
                            You completed <span className="text-white font-bold">{weeklyCount}</span> projects this week.
                        </p>
                    </div>
                </div>
                
                <button
                    onClick={handleGenerate}
                    disabled={loading}
                    className="flex items-center gap-2 bg-white text-slate-900 hover:bg-indigo-50 px-6 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-indigo-500/20 disabled:opacity-70 disabled:cursor-not-allowed whitespace-nowrap"
                >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-indigo-600" />}
                    {loading ? 'Analyzing...' : 'Generate Insights'}
                </button>
            </div>
        ) : (
            <div className="bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl relative">
                {/* Header Strip */}
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 flex items-center justify-between">
                     <div className="flex items-center gap-2 text-white font-bold">
                        <Sparkles className="w-5 h-5" /> Weekly Insights
                     </div>
                     <span className="text-xs font-mono text-indigo-100 bg-white/10 px-2 py-1 rounded">
                        {new Date().toLocaleDateString()}
                     </span>
                </div>

                <div className="p-6 md:p-8 grid md:grid-cols-2 gap-8">
                    {/* Left Column: Summary & Metrics */}
                    <div className="space-y-6">
                        <div>
                            <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Performance Summary</h4>
                            <p className="text-slate-200 text-lg leading-relaxed italic">
                                "{insight.weekSummary}"
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-green-400 font-bold mb-1">
                                    <TrendingUp className="w-4 h-4" /> Top Strength
                                </div>
                                <div className="text-white font-medium">{insight.topStrength}</div>
                            </div>
                             <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-orange-400 font-bold mb-1">
                                    <AlertCircle className="w-4 h-4" /> Weakness
                                </div>
                                <div className="text-white font-medium">{insight.primaryWeakness}</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Next Week's Plan */}
                    <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-white font-bold">Next Week's Battle Plan</h4>
                            <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded border border-indigo-500/30">
                                Focus: {insight.focusVibeRecommendation}
                            </span>
                        </div>
                        
                        <ul className="space-y-4">
                            {insight.actionPlan.map((step, idx) => (
                                <li key={idx} className="flex gap-3 text-sm text-slate-300">
                                    <div className="mt-0.5 w-5 h-5 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold shrink-0 text-white">
                                        {idx + 1}
                                    </div>
                                    {step}
                                </li>
                            ))}
                        </ul>

                        <button 
                            onClick={() => setInsight(null)}
                            className="mt-6 w-full text-center text-xs text-slate-500 hover:text-white transition-colors"
                        >
                            Close Report
                        </button>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
};
