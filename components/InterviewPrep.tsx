import React, { useState } from 'react';
import { Project } from '../types';
import { ProgressChart } from './ProgressChart';
import { Briefcase, Play, Loader2, FileText, BarChart2 } from 'lucide-react';

interface InterviewPrepProps {
  history: Project[];
  onGenerateQuiz: (jd: string) => Promise<void>;
  loading: boolean;
}

export const InterviewPrep: React.FC<InterviewPrepProps> = ({ history, onGenerateQuiz, loading }) => {
  const [jobDescription, setJobDescription] = useState('');
  
  // Filter history to show only interview/job-prep specific projects
  const interviewHistory = history.filter(p => p.type === 'job-interview' || p.type === 'interview');

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in space-y-8">
        
        {/* Input Section */}
        <div className="bg-slate-800 border border-slate-700 rounded-3xl p-6 md:p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <Briefcase className="w-6 h-6" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white">Interview Simulator</h2>
                    <p className="text-slate-400 text-sm">Paste a Job Description (JD) to get a tailored technical quiz.</p>
                </div>
            </div>

            <div className="relative mb-6">
                <textarea
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    className="w-full h-40 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-200 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    placeholder="Paste Job Description here (e.g. 'We are looking for a Senior React Developer with experience in Redux and AWS...')"
                />
                <FileText className="absolute top-4 right-4 text-slate-600 w-5 h-5" />
            </div>

            <button
                onClick={() => onGenerateQuiz(jobDescription)}
                disabled={loading || jobDescription.length < 10}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
            >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
                Generate Technical Assessment
            </button>
        </div>

        {/* Graph Section */}
        {interviewHistory.length > 0 && (
            <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6 md:p-8">
                <div className="flex items-center gap-2 mb-6">
                    <BarChart2 className="w-5 h-5 text-indigo-400" />
                    <h3 className="text-lg font-bold text-white">Interview Readiness Graph</h3>
                </div>
                <ProgressChart history={interviewHistory} />
                <p className="text-center text-xs text-slate-500 mt-4">Tracking performance on 'Interview' and 'Job Prep' challenges only.</p>
            </div>
        )}
    </div>
  );
};
