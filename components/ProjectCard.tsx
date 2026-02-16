import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Project, CodeReview } from '../types';
import { CodeEditor } from './CodeEditor';
import { CheckCircle, Copy, Terminal, AlertCircle, Code2, Award, ArrowRight, Eye } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onComplete: (project: Project, review?: CodeReview) => void;
  isCompleted: boolean;
  onReviewRequest: (code: string) => Promise<CodeReview>;
  readOnly?: boolean; 
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onComplete, isCompleted, onReviewRequest, readOnly = false }) => {
  const [revealedHints, setRevealedHints] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);
  const [mode, setMode] = useState<'view' | 'code' | 'review'>('view');
  const [review, setReview] = useState<CodeReview | null>(
      project.rating ? { 
          rating: project.rating, 
          feedback: project.feedback || '', 
          tips: [], 
          improvedCode: '' 
      } : null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(project.starterCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const revealHint = (index: number) => {
      setRevealedHints(prev => [...prev, index]);
  };

  const handleCodeSubmit = async (code: string) => {
    setIsSubmitting(true);
    try {
        const result = await onReviewRequest(code);
        setReview(result);
        setMode('review');
        onComplete(project, result);
    } catch (e) {
        console.error(e);
    } finally {
        setIsSubmitting(false);
    }
  };

  // Helper to remove markdown fences if the AI returns them
  const formatCodeDisplay = (code: string) => {
    if (!code) return '';
    return code.replace(/```[a-z]*\n?/gi, '').replace(/```/g, '').trim();
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-800 rounded-3xl border border-slate-700 overflow-hidden shadow-2xl animate-fade-in-up">
      {/* Header */}
      <div className="p-6 md:p-8 border-b border-slate-700 bg-slate-900/50">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{project.title}</h2>
                <div className="flex items-center gap-3 text-sm">
                    <span className="px-3 py-1 rounded-full bg-slate-700 text-slate-300 font-medium">
                        {project.difficulty}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-slate-700 text-slate-300 font-mono">
                        {project.language}
                    </span>
                    {project.rating && (
                        <span className={`px-3 py-1 rounded-full font-bold ${project.rating >= 8 ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                            Score: {project.rating}/10
                        </span>
                    )}
                </div>
            </div>
            {isCompleted ? (
                 <div className="flex items-center gap-2 text-green-400 bg-green-400/10 px-4 py-2 rounded-lg border border-green-400/20">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-semibold">Completed</span>
                </div>
            ) : (
                <div className="flex gap-2">
                    {!readOnly && mode === 'view' && (
                        <button
                            onClick={() => setMode('code')}
                            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold transition-all"
                        >
                            <Code2 className="w-5 h-5" />
                            Start Coding
                        </button>
                    )}
                    {!readOnly && (
                         <button
                            onClick={() => onComplete(project)}
                            className="flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-slate-200 px-4 py-3 rounded-xl font-bold transition-all"
                        >
                            Skip to Done
                        </button>
                    )}
                </div>
            )}
        </div>
      </div>

      <div className="p-6 md:p-8">
        {mode === 'view' && (
            <div className="space-y-8 animate-fade-in">
                {/* Description */}
                <section>
                    <h3 className="text-lg font-semibold text-slate-200 mb-3 flex items-center gap-2">
                        <Terminal className="w-5 h-5 text-blue-400" />
                        The Challenge
                    </h3>
                    <p className="text-slate-400 leading-relaxed text-lg">
                        {project.description}
                    </p>
                </section>

                {/* Code Snippet */}
                <section className="relative group">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
                            <code className="text-purple-400 font-bold">&lt;/&gt;</code>
                            Starter Code
                        </h3>
                        <button 
                            onClick={handleCopy}
                            className="text-xs flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                        >
                            <Copy className="w-4 h-4" />
                            {copied ? 'Copied!' : 'Copy'}
                        </button>
                    </div>
                    
                    <div className="relative rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
                        <pre className="p-4 overflow-x-auto text-sm md:text-base font-mono text-slate-300 leading-normal">
                        <code>{project.starterCode}</code>
                        </pre>
                    </div>
                </section>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Test Cases */}
                    <section>
                        <h3 className="text-lg font-semibold text-slate-200 mb-3 flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-yellow-400" />
                            Test Cases
                        </h3>
                        <ul className="space-y-3">
                            {project.testCases.map((test, index) => (
                            <li key={index} className="bg-slate-750 border border-slate-700/50 p-3 rounded-lg text-slate-300 text-sm font-mono flex gap-3">
                                <span className="text-slate-500 select-none">{index + 1}.</span>
                                {test}
                            </li>
                            ))}
                        </ul>
                    </section>

                    {/* Hints System */}
                    <section>
                        <h3 className="text-lg font-semibold text-slate-200 mb-3 flex items-center gap-2">
                            <Eye className="w-5 h-5 text-pink-400" />
                            Hints
                        </h3>
                        <div className="space-y-3">
                            {project.hints.map((hint, index) => {
                                const isRevealed = revealedHints.includes(index);
                                return (
                                    <div key={index} className="relative overflow-hidden rounded-xl border border-slate-700 bg-slate-800/50">
                                        <div className={`p-4 transition-all duration-500 ${isRevealed ? 'filter-none' : 'blur-md opacity-50 select-none'}`}>
                                            <p className="text-slate-300 text-sm italic">
                                                💡 {hint}
                                            </p>
                                        </div>
                                        
                                        {!isRevealed && (
                                            <div className="absolute inset-0 flex items-center justify-center bg-slate-900/20 z-10">
                                                <button 
                                                    onClick={() => revealHint(index)}
                                                    className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-bold text-sm transition-all shadow-lg border border-slate-600"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                    Reveal Hint {index + 1}
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                </div>
                
                {project.feedback && (
                    <div className="mt-8 pt-8 border-t border-slate-700">
                        <h3 className="text-lg font-semibold text-slate-200 mb-3">Past Feedback</h3>
                        <div className="bg-slate-700/30 p-4 rounded-lg text-slate-300">
                            {project.feedback}
                        </div>
                    </div>
                )}
            </div>
        )}

        {mode === 'code' && !readOnly && (
            <div className="animate-fade-in">
                 <button 
                    onClick={() => setMode('view')}
                    className="mb-4 text-sm text-slate-400 hover:text-white flex items-center gap-1"
                >
                    <ArrowRight className="w-4 h-4 rotate-180" /> Back to details
                </button>
                <CodeEditor 
                    starterCode={project.starterCode} 
                    onSubmit={handleCodeSubmit}
                    isSubmitting={isSubmitting}
                />
            </div>
        )}

        {mode === 'review' && review && (
            <div className="animate-fade-in space-y-8">
                <div className="flex items-center justify-center mb-8">
                    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 flex flex-col items-center">
                        <span className="text-slate-400 uppercase tracking-widest text-xs font-bold mb-2">Score</span>
                        <div className="flex items-baseline gap-1">
                            <span className={`text-5xl font-extrabold ${review.rating >= 8 ? 'text-green-400' : review.rating >= 5 ? 'text-yellow-400' : 'text-red-400'}`}>
                                {review.rating}
                            </span>
                            <span className="text-slate-600 font-bold text-xl">/10</span>
                        </div>
                    </div>
                </div>

                <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-indigo-300 mb-2 flex items-center gap-2">
                        <Award className="w-5 h-5" /> Feedback
                    </h3>
                    <p className="text-indigo-100 leading-relaxed">
                        {review.feedback}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-lg font-bold text-slate-200 mb-4">Improvement Tips</h3>
                        <ul className="space-y-3">
                            {review.tips.map((tip, idx) => (
                                <li key={idx} className="flex gap-3 text-slate-300 bg-slate-750 p-3 rounded-lg border border-slate-700/50">
                                    <span className="text-indigo-400 font-bold">•</span>
                                    {tip}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                         <h3 className="text-lg font-bold text-slate-200 mb-4">Refactored Solution</h3>
                         <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-950">
                            <pre className="p-4 overflow-x-auto text-xs md:text-sm font-mono text-slate-300 leading-normal h-auto max-h-96 code-scroll whitespace-pre-wrap">
                                <code>{formatCodeDisplay(review.improvedCode)}</code>
                            </pre>
                        </div>
                    </div>
                </div>

                 <button 
                    onClick={() => setMode('view')}
                    className="w-full mt-6 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-xl font-bold transition-all"
                >
                    Review Project Details
                </button>
            </div>
        )}
      </div>
    </div>
  );
};