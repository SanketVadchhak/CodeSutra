import React from 'react';
import { Logo } from './Logo';
import { Zap, Code2, Trophy, BrainCircuit, ArrowRight, Github } from 'lucide-react';

interface LandingPageProps {
    onStart: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30 overflow-x-hidden">
            {/* Navigation */}
            <nav className="w-full max-w-7xl mx-auto px-6 py-6 flex justify-between items-center animate-fade-in">
                <div className="flex items-center gap-2">
                    <Logo className="w-10 h-10" />
                    <span className="text-xl font-bold text-white tracking-tight">CodeSutra</span>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={onStart}
                        className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
                    >
                        Log In
                    </button>
                    <button
                        onClick={onStart}
                        className="bg-white text-slate-900 px-5 py-2 rounded-full text-sm font-bold hover:bg-indigo-50 transition-all shadow-lg shadow-indigo-500/20 hover:scale-105 active:scale-95"
                    >
                        Get Started
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative pt-12 md:pt-20 pb-32">
                {/* Background Elements */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-purple-600/10 rounded-full blur-[100px] -z-10"></div>

                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-8 animate-fade-in-up">
                        <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
                        AI-Powered Coding Mentor
                    </div>

                    <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight tracking-tight animate-fade-in-up">
                        Code based on your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">current vibe.</span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                        Stop scrolling, start coding. Get a bite-sized, AI-generated micro-project tailored to your mood, skill level, and tech stack in seconds.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <button
                            onClick={onStart}
                            className="w-full md:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-lg transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-2 group hover:scale-105 active:scale-95"
                        >
                            Start Coding Daily
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noreferrer"
                            className="w-full md:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-lg transition-all border border-slate-700 flex items-center justify-center gap-2 hover:border-slate-500"
                        >
                            <Github className="w-5 h-5" />
                            Star on GitHub
                        </a>
                    </div>
                </div>

                {/* Feature Grid */}
                <div className="max-w-6xl mx-auto px-6 mt-32 grid md:grid-cols-3 gap-8 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-8 rounded-3xl hover:border-indigo-500/30 transition-colors group hover:-translate-y-1 duration-300">
                        <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                            <BrainCircuit className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">AI-Generated Tasks</h3>
                        <p className="text-slate-400 leading-relaxed">
                            Never run out of ideas. Whether you feel "Lazy", "Brainy", or "Chaos", Gemini creates the perfect challenge for you.
                        </p>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-8 rounded-3xl hover:border-purple-500/30 transition-colors group hover:-translate-y-1 duration-300">
                        <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                            <Code2 className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Instant Feedback</h3>
                        <p className="text-slate-400 leading-relaxed">
                            Submit your solution and get an instant AI code review, refactoring tips, and a score out of 10.
                        </p>
                    </div>

                    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-8 rounded-3xl hover:border-pink-500/30 transition-colors group hover:-translate-y-1 duration-300">
                        <div className="w-12 h-12 bg-pink-500/10 rounded-2xl flex items-center justify-center text-pink-400 mb-6 group-hover:scale-110 transition-transform">
                            <Trophy className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Gamified Growth</h3>
                        <p className="text-slate-400 leading-relaxed">
                            Earn XP, unlock badges, maintain your streak, and visualize your skill progression over time.
                        </p>
                    </div>
                </div>

                {/* Mock UI Preview */}
                <div className="max-w-5xl mx-auto px-6 mt-32 relative animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl opacity-20 blur-lg animate-pulse"></div>
                    <div className="relative bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl">
                        <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/50 border-b border-slate-800">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                            </div>
                        </div>
                        <div className="p-8 grid md:grid-cols-2 gap-8 items-center">
                            <div className="space-y-4">
                                <div className="inline-block px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-bold">
                                    Current Vibe: Creative 🎨
                                </div>
                                <h3 className="text-2xl font-bold text-white">Generative Art Pattern</h3>
                                <p className="text-slate-400 text-sm">Create a function that generates a symmetric ASCII art pattern based on an input size N.</p>
                                <div className="h-2 bg-slate-800 rounded-full w-full overflow-hidden">
                                    <div className="h-full bg-indigo-500 w-3/4"></div>
                                </div>
                                <div className="flex gap-4 text-xs font-mono text-slate-500">
                                    <span>TypeScript</span>
                                    <span>•</span>
                                    <span>Intermediate</span>
                                </div>
                            </div>
                            <div className="bg-slate-950 rounded-lg p-4 font-mono text-xs text-slate-300 border border-slate-800 relative group cursor-default">
                                <div className="absolute top-2 right-2 flex gap-1">
                                    <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                                    <div className="w-2 h-2 rounded-full bg-slate-700"></div>
                                </div>
                                <span className="text-purple-400">function</span> <span className="text-blue-400">generatePattern</span>(n) {'{'}
                                <br />
                                &nbsp;&nbsp;<span className="text-slate-500">// Your solution here...</span>
                                <br />
                                &nbsp;&nbsp;<span className="text-slate-500">// TODO: Implement symmetry logic</span>
                                <br />
                                &nbsp;&nbsp;<span className="text-purple-400">return</span> result;
                                <br />
                                {'}'}

                                {/* Fake Cursor */}
                                <div className="absolute bottom-5 left-16 w-2 h-4 bg-indigo-500 animate-pulse"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="w-full bg-slate-900 border-t border-slate-800 py-12 mt-20">
                <div className="max-w-7xl mx-auto px-6 text-center text-slate-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} CodeSutra. Powered by ACE.</p>
                </div>
            </footer>
        </div>
    );
};