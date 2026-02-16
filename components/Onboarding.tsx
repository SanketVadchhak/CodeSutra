import React, { useState } from 'react';
import { UserProfile, UserStats } from '../types';
import { TECH_STACKS } from '../constants';
import { Terminal, ArrowRight, UserCircle, LogIn, Lock } from 'lucide-react';
import { apiService } from '../services/apiService';

interface OnboardingProps {
  onComplete: (profile: UserProfile, stats?: UserStats) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('signup');
  const [step, setStep] = useState<1 | 2>(1);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedStack, setSelectedStack] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const toggleTech = (tech: string) => {
    setSelectedStack(prev =>
      prev.includes(tech)
        ? prev.filter(t => t !== tech)
        : [...prev, tech]
    );
  };

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Email and password are required.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await apiService.login(email, password);
      if (data) {
        onComplete(data.profile, data.stats);
      } else {
        setError('Invalid email or password.');
      }
    } catch (e) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFinishSignup = async () => {
    if (!username || !email || !password) {
      setError('Username, email, and password are required.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (step === 2 && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await apiService.createUser({
        username,
        email,
        password,
        techStack: selectedStack,
        hiddenTechStack: [],
        avatar: '🧑‍💻',
        isAuthenticated: true,
      });
      onComplete(data.profile, data.stats);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-8 animate-fade-in-up">
      {mode === 'login' ? (
        <div className="bg-slate-800 rounded-3xl border border-slate-700 p-8 shadow-2xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-green-500/20 flex items-center justify-center text-green-400">
              <LogIn className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
              <p className="text-slate-400">Log in to resume your progress.</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-green-500 transition-colors"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-green-500 transition-colors"
                placeholder="••••••••"
              />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              onClick={handleLogin}
              disabled={!email || !password || loading}
              className="w-full bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
            >
              {loading ? 'Logging in...' : 'Log In'}
            </button>
            <p className="text-center text-slate-400 text-sm">
              New here? <button onClick={() => { setMode('signup'); setError(null); setPassword(''); }} className="text-indigo-400 hover:underline">Create Account</button>
            </p>
          </div>
        </div>
      ) : (
        step === 1 ? (
          <div className="bg-slate-800 rounded-3xl border border-slate-700 p-8 shadow-2xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                <UserCircle className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Create Profile</h2>
                <p className="text-slate-400">Join VibeBot to track your coding journey.</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="e.g. CodeNinja"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="At least 6 characters"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="••••••••"
                />
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!username || !email || !password || password.length < 6 || password !== confirmPassword}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 mt-4"
              >
                Next Step <ArrowRight className="w-5 h-5" />
              </button>

              <p className="text-center text-slate-400 text-sm">
                Already have an account? <button onClick={() => { setMode('login'); setError(null); }} className="text-green-400 hover:underline">Log In</button>
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-slate-800 rounded-3xl border border-slate-700 p-8 shadow-2xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                <Terminal className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Your Stack</h2>
                <p className="text-slate-400">Select technologies you want to practice.</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mb-8">
              {TECH_STACKS.map(tech => (
                <button
                  key={tech}
                  onClick={() => toggleTech(tech)}
                  className={`
                    px-4 py-2 rounded-lg font-medium text-sm transition-all border
                    ${selectedStack.includes(tech)
                      ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-500/25'
                      : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
                    }
                  `}
                >
                  {tech}
                </button>
              ))}
            </div>

            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
            <button
              onClick={handleFinishSignup}
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
            >
              {loading ? 'Creating account...' : 'Complete Setup'}
            </button>
          </div>
        )
      )}
    </div>
  );
};
