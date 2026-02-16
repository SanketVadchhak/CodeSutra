import React from 'react';
import { Project } from '../types';
import { Calendar, CheckCircle2, ChevronRight } from 'lucide-react';

interface HistoryListProps {
  history: Project[];
  onSelect: (project: Project) => void;
}

export const HistoryList: React.FC<HistoryListProps> = ({ history, onSelect }) => {
  if (history.length === 0) {
    return (
        <div className="text-center py-12 text-slate-500">
            No completed projects yet. Time to catch a vibe!
        </div>
    );
  }

  return (
    <div className="w-full max-w-2xl space-y-3">
        {history.map((project) => (
            <button
                key={project.id}
                onClick={() => onSelect(project)}
                className="w-full bg-slate-800 hover:bg-slate-750 border border-slate-700 hover:border-slate-600 rounded-xl p-4 flex items-center justify-between transition-all group"
            >
                <div className="flex flex-col items-start gap-1">
                    <h4 className="text-white font-medium group-hover:text-indigo-400 transition-colors">{project.title}</h4>
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {project.completedAt || new Date(project.timestamp).toLocaleDateString()}
                        </span>
                        <span className="bg-slate-700/50 px-2 py-0.5 rounded text-slate-400">
                            {project.language}
                        </span>
                    </div>
                </div>
                
                <div className="flex items-center gap-4">
                    {project.rating && (
                        <div className={`text-sm font-bold ${project.rating >= 8 ? 'text-green-400' : 'text-yellow-400'}`}>
                            {project.rating}/10
                        </div>
                    )}
                    <ChevronRight className="w-5 h-5 text-slate-600 group-hover:text-white" />
                </div>
            </button>
        ))}
    </div>
  );
};
