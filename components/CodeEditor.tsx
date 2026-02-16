import React, { useState, useRef } from 'react';
import { Play, Loader2 } from 'lucide-react';

interface CodeEditorProps {
  starterCode: string;
  onSubmit: (code: string) => void;
  isSubmitting: boolean;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({ starterCode, onSubmit, isSubmitting }) => {
  const [code, setCode] = useState(starterCode);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.target as HTMLTextAreaElement;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const newCode = code.substring(0, start) + '  ' + code.substring(end);
      
      setCode(newCode);
      
      setTimeout(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      }, 0);
    }
  };

  return (
    <div className="flex flex-col animate-fade-in h-full">
        <div className="relative group flex-1 flex flex-col min-h-[70vh]">
            {/* Glow Effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl opacity-30 group-hover:opacity-50 transition duration-500 blur"></div>
            
            <div className="relative bg-slate-900 rounded-xl overflow-hidden border border-slate-700 flex-1 flex flex-col shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-800 border-b border-slate-700 shrink-0">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                    </div>
                    <span className="text-xs font-mono text-slate-400">solution</span>
                </div>
                
                {/* Editor Area */}
                <div className="relative flex-1 bg-slate-950">
                    <textarea
                        ref={textareaRef}
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="absolute inset-0 w-full h-full p-4 pb-24 bg-transparent text-slate-300 font-mono resize-none focus:outline-none code-scroll text-sm leading-relaxed"
                        spellCheck={false}
                        autoCapitalize="off"
                        autoComplete="off"
                        autoCorrect="off"
                        placeholder="// Write your solution here..."
                    />
                    
                    {/* Floating Submit Button inside the editor area */}
                    <div className="absolute bottom-4 right-4 z-10">
                         <button
                            onClick={() => onSubmit(code)}
                            disabled={isSubmitting}
                            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white px-6 py-2.5 rounded-lg font-bold transition-all shadow-lg hover:shadow-indigo-500/25 border border-indigo-400/20"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Reviewing...</span>
                                </>
                            ) : (
                                <>
                                    <Play className="w-4 h-4 fill-current" />
                                    <span>Submit Solution</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};