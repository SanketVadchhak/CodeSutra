import React, { useState, useEffect } from 'react';
import { Project, CodeReview } from '../types';
import { CodeEditor } from './CodeEditor';
import { Timer, AlertTriangle, Play, Award, Loader2 } from 'lucide-react';

interface InterviewModeProps {
  project: Project;
  onComplete: (project: Project, review?: CodeReview) => void;
  onReviewRequest: (code: string) => Promise<CodeReview>;
}

export const InterviewMode: React.FC<InterviewModeProps> = ({ project, onComplete, onReviewRequest }) => {
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 mins
  const [isActive, setIsActive] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [review, setReview] = useState<CodeReview | null>(null);

  useEffect(() => {
    let interval: number;
    if (isActive && timeLeft > 0) {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleSubmit = async (code: string) => {
    setIsActive(false);
    setIsSubmitting(true);
    try {
        const result = await onReviewRequest(code);
        setReview(result);
        onComplete(project, result);
    } catch (e) {
        console.error(e);
    } finally {
        setIsSubmitting(false);
    }
  };

  if (review) {
      return (
          <div className="w-full max-w-4xl mx-auto animate-fade-in space-y-6">
              <div className="bg-indigo-900/30 border border-indigo-500 rounded-3xl p-8 text-center">
                  <h2 className="text-3xl font-bold text-white mb-2">Interview Ended</h2>
                  <div className="flex justify-center items-center gap-4 mt-6">
                       <div className="text-center">
                           <p className="text-slate-400 text-sm uppercase tracking-wider">Score</p>
                           <p className="text-4xl font-extrabold text-white">{review.rating}/10</p>
                       </div>
                       <div className="w-px h-12 bg-indigo-500/50"></div>
                       <div className="text-center">
                           <p className="text-slate-400 text-sm uppercase tracking-wider">Time Left</p>
                           <p className="text-4xl font-extrabold text-emerald-400">{formatTime(timeLeft)}</p>
                       </div>
                  </div>
              </div>
              
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
                   <h3 className="text-xl font-bold text-white mb-4">Interviewer Feedback</h3>
                   <p className="text-slate-300 leading-relaxed mb-6">{review.feedback}</p>
                   
                   <h4 className="font-bold text-indigo-400 mb-2">Optimization Tips</h4>
                   <ul className="list-disc list-inside text-slate-400 space-y-2">
                       {review.tips.map((tip, i) => <li key={i}>{tip}</li>)}
                   </ul>
              </div>
          </div>
      )
  }

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row gap-6 animate-fade-in md:h-[calc(100vh-140px)] h-auto">
        {/* Left Panel: Problem Statement */}
        {/* On mobile: h-auto to show full text. On desktop: h-full with overflow */}
        <div className="w-full md:w-1/3 bg-slate-800 border border-slate-700 rounded-2xl p-6 md:overflow-y-auto flex flex-col h-auto md:h-full">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-red-400 font-bold animate-pulse">
                    <Timer className="w-5 h-5" />
                    <span className="font-mono text-xl">{formatTime(timeLeft)}</span>
                </div>
                <span className="bg-indigo-600 text-white text-xs px-2 py-1 rounded">Hard</span>
            </div>

            <h2 className="text-xl font-bold text-white mb-4">{project.title}</h2>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed whitespace-pre-wrap">{project.description}</p>

            <div className="mb-6">
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-3 h-3 text-yellow-500" /> Constraints
                </h3>
                <ul className="space-y-2">
                    {project.constraints?.map((c, i) => (
                        <li key={i} className="text-xs text-yellow-100 bg-yellow-500/10 border border-yellow-500/20 p-2 rounded">
                            {c}
                        </li>
                    )) || <li className="text-xs text-slate-500">No specific constraints.</li>}
                </ul>
            </div>

            <div className="mt-auto pt-6 border-t border-slate-700">
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Examples</h3>
                {project.testCases.map((tc, i) => (
                    <div key={i} className="text-xs font-mono text-slate-500 mb-1">{tc}</div>
                ))}
            </div>
        </div>

        {/* Right Panel: Editor */}
        {/* On mobile: Fixed height for editor to be usable */}
        <div className="w-full md:w-2/3 flex flex-col h-[600px] md:h-full">
             <div className="flex-1 bg-slate-900 rounded-2xl border border-slate-700 overflow-hidden relative">
                <CodeEditor 
                    starterCode={project.starterCode} 
                    onSubmit={handleSubmit} 
                    isSubmitting={isSubmitting} 
                />
             </div>
        </div>
    </div>
  );
};