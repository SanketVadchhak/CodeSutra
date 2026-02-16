import React, { useState } from 'react';
import { Project, UserStats, UserProfile } from '../types';
import { X, Copy, Check, Share2, Download, Zap, Trophy, Flame } from 'lucide-react';

interface ShareModalProps {
  project: Project;
  stats: UserStats;
  user: UserProfile;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ project, stats, user, onClose }) => {
  const [copied, setCopied] = useState(false);

  // Generate shareable text
  const shareText = `
🚀 VibeBot Challenge Completed!
🏆 Project: ${project.title}
📚 Stack: ${project.language}
⚡ Rating: ${project.rating || 'N/A'}/10
🔥 Streak: ${stats.streak} days
✨ Total XP: ${stats.xp}

Can you beat my code? #VibeBot #CodingDaily
  `.trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'VibeBot Completion',
          text: shareText,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white z-10">
          <X className="w-6 h-6" />
        </button>

        {/* Share Card Visual */}
        <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-purple-900 p-8 text-center relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
            
            <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center text-white shadow-xl mb-4 text-3xl">
                    {user.avatar || '🧑‍💻'}
                </div>
                
                <h2 className="text-2xl font-bold text-white mb-1">Challenge Crushed!</h2>
                <p className="text-indigo-200 text-sm font-medium mb-6">@{user.username}</p>

                <div className="bg-slate-950/50 backdrop-blur-md rounded-xl p-4 w-full border border-white/10 mb-6">
                    <h3 className="text-lg font-bold text-white mb-1">{project.title}</h3>
                    <div className="flex items-center justify-center gap-2 text-sm text-slate-300 mb-4">
                         <span className="bg-slate-800 px-2 py-0.5 rounded text-xs border border-slate-700">{project.language}</span>
                         <span>•</span>
                         <span className="bg-slate-800 px-2 py-0.5 rounded text-xs border border-slate-700">{project.difficulty}</span>
                    </div>

                    <div className="flex justify-between items-center border-t border-white/10 pt-4">
                        <div className="flex flex-col items-center">
                            <span className="text-xs text-slate-400 uppercase font-bold">Score</span>
                            <div className="flex items-center gap-1 text-yellow-400 font-bold text-xl">
                                <Trophy className="w-4 h-4" /> {project.rating || '-'}/10
                            </div>
                        </div>
                        <div className="w-px h-8 bg-white/10"></div>
                        <div className="flex flex-col items-center">
                            <span className="text-xs text-slate-400 uppercase font-bold">Streak</span>
                            <div className="flex items-center gap-1 text-orange-400 font-bold text-xl">
                                <Flame className="w-4 h-4" /> {stats.streak}
                            </div>
                        </div>
                         <div className="w-px h-8 bg-white/10"></div>
                        <div className="flex flex-col items-center">
                            <span className="text-xs text-slate-400 uppercase font-bold">XP</span>
                            <div className="flex items-center gap-1 text-purple-400 font-bold text-xl">
                                <Zap className="w-4 h-4" /> {stats.xp}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Actions */}
        <div className="p-6 bg-slate-900 space-y-3">
             <button 
                onClick={handleCopy}
                className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white py-3 rounded-xl font-bold transition-all border border-slate-700"
            >
                {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5" />}
                {copied ? 'Copied to Clipboard!' : 'Copy Share Text'}
            </button>
            
            <button 
                onClick={handleNativeShare}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-900/20"
            >
                <Share2 className="w-5 h-5" />
                Share App
            </button>
        </div>
      </div>
    </div>
  );
};
