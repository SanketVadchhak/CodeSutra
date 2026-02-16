import React, { useState } from 'react';
import { LearningPath, Project } from '../types';
import { getLearningAdvice } from '../services/geminiService';
import { Sparkles, BrainCircuit, Target, BookOpen, Loader2, CheckCircle2 } from 'lucide-react';

interface LearningSuggestionsProps {
  history: Project[];
  techStack: string[];
}

export const LearningSuggestions: React.FC<LearningSuggestionsProps> = ({ history, techStack }) => {
  const [advice, setAdvice] = useState<LearningPath | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGetAdvice = async () => {
    setLoading(true);
    try {
        const result = await getLearningAdvice(history, techStack);
        setAdvice(result);
    } catch (e) {
        console.error("Failed to get advice", e);
    } finally {
        setLoading(false);
    }
  };

  if (!advice) {
    return (
        <div className="w-full max-w-2xl bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-indigo-500/30 rounded-2xl p-6 flex flex-col items-center justify-center text-center">
            <Sparkles className="w-8 h-8 text-indigo-400 mb-3" />
            <h3 className="text-xl font-bold text-white mb-2">Ready to Level Up?</h3>
            <p className="text-slate-400 mb-6">
                Get personalized learning suggestions based on your completion history and current stack.
            </p>
            <button
                onClick={handleGetAdvice}
                disabled={loading || history.length < 1}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20 flex items-center gap-2"
            >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <BrainCircuit className="w-5 h-5" />}
                Analyze My Skills
            </button>
            {history.length < 1 && (
                <p className="text-xs text-slate-500 mt-3">Complete at least one project first.</p>
            )}
        </div>
    );
  }

  return (
    <div className="w-full max-w-2xl space-y-6 animate-fade-in">
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4 border-b border-slate-700 pb-4">
                <BrainCircuit className="w-6 h-6 text-indigo-400" />
                <h3 className="text-xl font-bold text-white">Your Learning Path</h3>
            </div>
            
            <p className="text-slate-300 italic mb-6">"{advice.rationale}"</p>

            <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <h4 className="flex items-center gap-2 text-green-400 font-bold mb-3">
                        <CheckCircle2 className="w-4 h-4" /> Strengths
                    </h4>
                    <ul className="list-disc list-inside text-slate-400 space-y-1 text-sm">
                        {advice.strengths.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                </div>
                 <div>
                    <h4 className="flex items-center gap-2 text-orange-400 font-bold mb-3">
                        <Target className="w-4 h-4" /> Focus Areas
                    </h4>
                    <ul className="list-disc list-inside text-slate-400 space-y-1 text-sm">
                        {advice.weaknesses.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                </div>
            </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
                <h4 className="flex items-center gap-2 text-blue-400 font-bold mb-3">
                    <BookOpen className="w-4 h-4" /> Study Topics
                </h4>
                <div className="flex flex-wrap gap-2">
                    {advice.recommendedTopics.map((topic, i) => (
                        <span key={i} className="bg-blue-500/10 text-blue-300 px-3 py-1 rounded-full text-xs border border-blue-500/20">
                            {topic}
                        </span>
                    ))}
                </div>
            </div>

            <div className="bg-gradient-to-br from-purple-900/30 to-slate-800 border border-purple-500/30 rounded-2xl p-6">
                <h4 className="flex items-center gap-2 text-purple-400 font-bold mb-3">
                    <Sparkles className="w-4 h-4" /> Next Tech to Learn
                </h4>
                <div className="text-2xl font-bold text-white mb-1">
                    {advice.newTechSuggestion}
                </div>
                <div className="text-xs text-purple-300">Recommended expansion</div>
            </div>
        </div>
        
        <button 
            onClick={() => setAdvice(null)}
            className="text-sm text-slate-500 hover:text-slate-300 underline w-full text-center"
        >
            Clear Analysis
        </button>
    </div>
  );
};