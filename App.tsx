import React, { useState, useEffect } from 'react';
import { VibeSelector } from './components/VibeSelector';
import { ProjectCard } from './components/ProjectCard';
import { Stats } from './components/Stats';
import { Onboarding } from './components/Onboarding';
import { LandingPage } from './components/LandingPage';
import { HistoryList } from './components/HistoryList';
import { LevelUpDashboard } from './components/LevelUpDashboard';
import { SkillTree } from './components/SkillTree';
import { InterviewMode } from './components/InterviewMode';
import { InterviewPrep } from './components/InterviewPrep';
import { BadgeModal } from './components/BadgeModal';
import { ProfileMenu } from './components/ProfileMenu';
import { TechStackManager } from './components/TechStackManager';
import { ShareModal } from './components/ShareModal';
import { DailyTip } from './components/DailyTip';
import { Logo } from './components/Logo';
import { Vibe, Project, UserStats, UserProfile, CodeReview, Badge, WeaknessProfile } from './types';
import { INITIAL_STATS, AVAILABLE_BADGES, XP_PER_LEVEL, SKILL_TREE } from './constants';
import { generateProject, generateJobChallenge, reviewCode } from './services/geminiService';
import { apiService } from './services/apiService';
import { getPersona } from './services/personaService';
import { Zap, Loader2, ArrowLeft, History as HistoryIcon, User, Share2, ChevronDown, Gamepad2, Medal, Briefcase } from 'lucide-react';
import confetti from 'canvas-confetti';

type Tab = 'dashboard' | 'history' | 'profile' | 'skills' | 'interview-prep';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<UserStats>(INITIAL_STATS);
  const [currentVibe, setCurrentVibe] = useState<Vibe | null>(null);
  const [project, setProject] = useState<Project | null>(null);
  const [selectedHistoryProject, setSelectedHistoryProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [showBadgeModal, setShowBadgeModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [initializing, setInitializing] = useState(true);
  const [isAuthFlow, setIsAuthFlow] = useState(false);

  // Manual Difficulty Override
  const [manualDifficulty, setManualDifficulty] = useState<string | null>(null);

  // Initialize: restore session from token and load profile/stats from API
  useEffect(() => {
    let cancelled = false;
    if (apiService.getSession()) {
      apiService.loadUserData()
        .then((data) => {
          if (cancelled) return;
          if (data) {
            const today = new Date();
            const lastDate = data.stats.lastCompletedDate ? new Date(data.stats.lastCompletedDate) : null;
            let risk: UserStats['streakRisk'] = 'low';
            if (lastDate) {
              const diffTime = Math.abs(today.getTime() - lastDate.getTime());
              const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
              if (diffDays > 1) risk = 'medium';
              if (diffDays > 2) risk = 'high';
              if (diffDays > 3) risk = 'critical';
            }
            setUser(data.profile);
            setStats({ ...data.stats, streakRisk: risk });
          } else {
            apiService.clearSession();
          }
        })
        .catch(() => {
          if (!cancelled) apiService.clearSession();
        })
        .finally(() => {
          if (!cancelled) setInitializing(false);
        });
    } else {
      setInitializing(false);
    }
    return () => { cancelled = true; };
  }, []);

  const handleUserSetup = (profile: UserProfile, statsFromApi?: UserStats) => {
    setUser(profile);
    setStats(statsFromApi ?? INITIAL_STATS);
    setIsAuthFlow(false);
  };

  const handleLogout = () => {
    apiService.clearSession();
    setUser(null);
    setStats(INITIAL_STATS);
    setProject(null);
    setCurrentVibe(null);
    setActiveTab('dashboard');
    setManualDifficulty(null);
    setIsAuthFlow(false);
  };

  const handleUpdateProfile = (updated: Partial<UserProfile>) => {
    if (user) {
      const next = { ...user, ...updated };
      setUser(next);
      apiService.saveUserData(next).catch((e) => console.error("Failed to save profile", e));
    }
  };

  const handleUpdateTechStack = (active: string[], hidden: string[]) => {
    if (user) {
      const next = { ...user, techStack: active, hiddenTechStack: hidden };
      setUser(next);
      apiService.saveUserData(next).catch((e) => console.error("Failed to save profile", e));
    }
  };

  // Difficulty Engine 2.0: Uses Skill Index
  const calculateDifficulty = (): string => {
    if (manualDifficulty) return manualDifficulty;

    const { skillIndex } = stats;
    if (skillIndex < 120) return "Beginner";
    if (skillIndex < 160) return "Intermediate";
    if (skillIndex < 200) return "Advanced";
    return "Expert"; // New tier
  };

  const handleVibeSelect = async (vibe: Vibe) => {
    setCurrentVibe(vibe);
    setLoading(true);
    setError(null);
    setProject(null);

    try {
      // Exclude hidden stack from generation
      const activeTechStack = user?.techStack || [];
      const difficulty = calculateDifficulty();
      const isInterview = vibe.id === 'interview';

      // --- SKILL TREE INTEGRATION ---
      const nextSkillNode = SKILL_TREE.find(node => !stats.unlockedSkills.includes(node.id));
      const focusTopic = nextSkillNode ? `${nextSkillNode.label}: ${nextSkillNode.description}` : undefined;

      const geminiResponse = await generateProject(vibe, activeTechStack, difficulty, isInterview, focusTopic);

      const newProject: Project = {
        id: crypto.randomUUID(),
        ...geminiResponse,
        language: activeTechStack[0] || 'JavaScript',
        timestamp: Date.now(),
        type: isInterview ? 'interview' : 'standard'
      };

      setProject(newProject);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Oops! The creative juices got stuck. Try another vibe?";
      setError(message);
      console.error(err);
      setCurrentVibe(null);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateJDQuiz = async (jd: string) => {
    setLoading(true);
    setError(null);
    try {
      const techStack = user?.techStack || [];
      const geminiResponse = await generateJobChallenge(jd, techStack);

      const newProject: Project = {
        id: crypto.randomUUID(),
        ...geminiResponse,
        language: techStack[0] || 'JavaScript',
        timestamp: Date.now(),
        type: 'job-interview' // Special type
      };

      setProject(newProject);
    } catch (err) {
      setError("Failed to generate interview challenge. Try shortening the JD.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateXPAndLevel = (currentStats: UserStats, xpGain: number): { xp: number, level: number } => {
    let newXP = currentStats.xp + xpGain;
    let newLevel = currentStats.level;
    if (newXP >= newLevel * XP_PER_LEVEL) {
      newLevel++;
      confetti({ particleCount: 200, spread: 120, colors: ['#ffffff', '#6366f1'] }); // Level up confetti
    }
    return { xp: newXP, level: newLevel };
  };

  const handleComplete = async (completedProject: Project, review?: CodeReview) => {
    const today = new Date().toISOString().split('T')[0];
    const existingIndex = stats.history.findIndex(p => p.id === completedProject.id);

    try {
      const result = await apiService.saveCompletedProject(
        {
          ...completedProject,
          rating: review?.rating,
          userCode: review?.improvedCode ? 'Code Submitted' : undefined,
          feedback: review?.feedback,
          completedAt: today,
        },
        review
      );
      setStats(result.stats);
      if (!existingIndex) {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
    } catch (e) {
      console.error("Failed to save progress", e);
      // Fallback: optimistic local update so UX isn't broken
      const lastDate = stats.lastCompletedDate;
      let newStreak = stats.streak;
      if (lastDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayString = yesterday.toISOString().split('T')[0];
        if (lastDate === yesterdayString) newStreak += 1;
        else if (lastDate === null || lastDate < yesterdayString) newStreak = 1;
      }
      const updatedProject = { ...completedProject, rating: review?.rating, userCode: review?.improvedCode ? 'Code Submitted' : undefined, feedback: review?.feedback, completedAt: today };
      const newHistory = existingIndex >= 0
        ? stats.history.map((p, i) => (i === existingIndex ? updatedProject : p))
        : [updatedProject, ...stats.history];
      const totalCompleted = existingIndex >= 0 ? stats.totalCompleted : stats.totalCompleted + 1;
      const baseXP = 50;
      const ratingBonus = (review?.rating || 0) * 10;
      const difficultyMultiplier = completedProject.difficulty === "Advanced" ? 1.5 : completedProject.difficulty === "Intermediate" ? 1.2 : 1;
      const xpGain = Math.round((baseXP + ratingBonus) * difficultyMultiplier);
      const { xp, level } = updateXPAndLevel(stats, xpGain);
      const skillDrift = ((review?.rating || 5) - 5) * 2;
      const newSkillIndex = Math.max(0, stats.skillIndex + skillDrift);
      let newWeaknessProfile = { ...stats.weaknessProfile };
      if (review?.weaknessDetected) {
        const key = review.weaknessDetected as keyof WeaknessProfile;
        newWeaknessProfile[key] = (newWeaknessProfile[key] || 0) + 1;
      }
      const newBadges = [...stats.badges];
      if (completedProject.type === 'interview' && (review?.rating || 0) >= 7 && !newBadges.some(b => b.id === 'interviewer')) {
        const badge = AVAILABLE_BADGES.find(b => b.id === 'interviewer');
        if (badge) newBadges.push({ ...badge, unlockedAt: Date.now() });
      }
      setStats({
        ...stats,
        streak: newStreak,
        streakRisk: 'low',
        totalCompleted,
        lastCompletedDate: today,
        history: newHistory,
        xp,
        level,
        skillIndex: newSkillIndex,
        weaknessProfile: newWeaknessProfile,
        badges: newBadges,
      });
      if (!existingIndex) confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
  };

  const handleReviewRequest = async (code: string): Promise<CodeReview> => {
    if (!project) throw new Error("No active project");
    return await reviewCode(project.title, code, user?.techStack || []);
  };

  const handleReset = () => {
    setProject(null);
    setCurrentVibe(null);
    setError(null);
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  const isProjectCompleted = (id: string) => stats.history.some(p => p.id === id);

  // Get current badge (last unlocked)
  const currentBadge = stats.badges.length > 0 ? stats.badges[stats.badges.length - 1] : null;

  // Calculate Persona Title
  const { title: userTitle, stackBadge } = user ? getPersona(stats.level, user.techStack) : { title: '', stackBadge: '' };

  if (initializing) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
      </div>
    );
  }

  if (!user) {
    if (isAuthFlow) {
      return (
        <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8 flex flex-col items-center justify-center relative overflow-hidden">
          {/* Background Atmosphere for Login */}
          <div className="absolute top-[-20%] left-[-20%] w-[70%] h-[70%] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
          <div className="absolute bottom-[-20%] right-[-20%] w-[70%] h-[70%] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ animationDelay: '1s' }}></div>

          <button
            onClick={() => setIsAuthFlow(false)}
            className="absolute top-8 left-8 text-slate-500 hover:text-white flex items-center gap-2 z-20 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </button>

          <header className="mb-8 flex items-center gap-3 relative z-10">
            <Logo className="w-12 h-12" />
            <h1 className="text-3xl font-bold tracking-tight text-white">CodeSutra</h1>
          </header>
          <div className="relative z-10">
            <Onboarding onComplete={handleUserSetup} />
          </div>
        </div>
      );
    }

    return <LandingPage onStart={() => setIsAuthFlow(true)} />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8 flex flex-col items-center relative overflow-hidden">

      {/* Dynamic Atmospheric Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px] animate-[pulse_8s_infinite]"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] animate-[pulse_10s_infinite]" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-slate-900/50 rounded-full blur-[100px]"></div>
      </div>

      {showBadgeModal && (
        <BadgeModal
          unlockedBadges={stats.badges}
          onClose={() => setShowBadgeModal(false)}
        />
      )}

      {showShareModal && project && (
        <ShareModal
          project={project}
          stats={stats}
          user={user}
          onClose={() => setShowShareModal(false)}
        />
      )}

      {/* Header */}
      <header className="w-full max-w-4xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 relative z-10">
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center gap-3">
            <Logo className="w-12 h-12" />
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white leading-none">CodeSutra</h1>
              <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">{userTitle}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setShowBadgeModal(true)}
              className="flex items-center gap-1 bg-slate-800 border border-purple-500/30 px-3 py-1.5 rounded-full text-xs text-purple-200"
            >
              {currentBadge ? (
                <>
                  <span>{currentBadge.icon}</span>
                  <span className="font-bold">{currentBadge.label}</span>
                </>
              ) : (
                <span className="flex items-center gap-1"><Medal className="w-3 h-3" /> Badges</span>
              )}
            </button>
            <ProfileMenu user={user} onLogout={handleLogout} onUpdateProfile={handleUpdateProfile} />
          </div>
        </div>

        {/* Navigation Tabs */}
        {!project && !selectedHistoryProject && (
          <div className="flex bg-slate-800/80 backdrop-blur-md p-1 rounded-xl border border-slate-700 overflow-x-auto self-center md:self-auto max-w-full no-scrollbar shadow-lg">
            <button onClick={() => setActiveTab('dashboard')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'dashboard' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}>Dashboard</button>
            <button onClick={() => setActiveTab('history')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'history' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}>History</button>
            <button onClick={() => setActiveTab('profile')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'profile' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}>Growth</button>
            <button onClick={() => setActiveTab('skills')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'skills' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}>Skills</button>
            <button onClick={() => setActiveTab('interview-prep')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'interview-prep' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}>Prep</button>
          </div>
        )}

        <div className="hidden md:flex items-center gap-3">
          {/* Top Right Current Badge */}
          <button
            onClick={() => setShowBadgeModal(true)}
            className="group flex items-center gap-2 bg-slate-800/80 backdrop-blur-md hover:bg-slate-750 border border-purple-500/30 hover:border-purple-500/50 pl-3 pr-4 py-1.5 rounded-full shadow-lg shadow-purple-900/20 transition-all"
          >
            {currentBadge ? (
              <>
                <span className="text-xl group-hover:scale-110 transition-transform">{currentBadge.icon}</span>
                <div className="flex flex-col leading-none text-left">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Current Rank</span>
                  <span className="text-xs font-bold text-purple-200">{currentBadge.label}</span>
                </div>
              </>
            ) : (
              <>
                <Medal className="w-5 h-5 text-slate-500" />
                <span className="text-xs font-bold text-slate-500">View Badges</span>
              </>
            )}
          </button>

          <ProfileMenu user={user} onLogout={handleLogout} onUpdateProfile={handleUpdateProfile} />
        </div>
      </header>

      <main className="w-full flex-1 flex flex-col items-center max-w-4xl mx-auto relative z-10">

        {/* VIEW: Active Project (Standard, Interview Mode, or Job Prep) */}
        {project && !loading && (
          <div className="w-full flex flex-col items-center animate-fade-in-up">
            <div className="w-full flex justify-between items-center mb-6">
              <button onClick={handleReset} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><ArrowLeft className="w-4 h-4" /> Back to Dashboard</button>
              {isProjectCompleted(project.id) && (
                <button onClick={handleShare} className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors text-sm font-medium"><Share2 className="w-4 h-4" /> Share Result</button>
              )}
            </div>

            {(project.type === 'interview' || project.type === 'job-interview') ? (
              <InterviewMode
                project={project}
                onComplete={handleComplete}
                onReviewRequest={handleReviewRequest}
              />
            ) : (
              <ProjectCard
                project={project}
                onComplete={handleComplete}
                isCompleted={isProjectCompleted(project.id)}
                onReviewRequest={handleReviewRequest}
              />
            )}
          </div>
        )}

        {/* VIEW: Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center mt-20 animate-pulse">
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 rounded-full"></div>
              <Loader2 className="w-16 h-16 text-indigo-500 animate-spin relative z-10" />
            </div>
            <p className="mt-8 text-xl font-medium text-slate-300">Generating Assessment...</p>
            <p className="mt-2 text-slate-500 text-sm">Aligning complexity to Level {stats.level}</p>
          </div>
        )}

        {/* VIEW: Dashboard */}
        {!project && !loading && !selectedHistoryProject && activeTab === 'dashboard' && (
          <div className="w-full flex flex-col items-center animate-fade-in">
            <div className="text-center mb-10 max-w-lg w-full">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                Hey, {user.username}.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Ready to code?</span>
              </h2>
              <div className="flex items-center justify-center gap-2 mt-6">
                <span className="text-slate-400 text-sm">Difficulty:</span>
                <div className="relative group">
                  <select
                    value={manualDifficulty || calculateDifficulty()}
                    onChange={(e) => setManualDifficulty(e.target.value)}
                    className="appearance-none bg-slate-800 border border-slate-700 hover:border-indigo-500 text-indigo-400 font-bold py-2 pl-4 pr-10 rounded-xl cursor-pointer focus:outline-none transition-colors"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Expert">Expert</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-indigo-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            <DailyTip />

            <TechStackManager
              activeStack={user.techStack}
              hiddenStack={user.hiddenTechStack || []}
              onUpdateStack={handleUpdateTechStack}
              stackBadge={stackBadge}
            />

            <Stats stats={stats} />
            <VibeSelector onSelect={handleVibeSelect} disabled={loading} />
            {error && <div className="mt-8 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg max-w-md text-center">{error}</div>}
          </div>
        )}

        {/* VIEW: History */}
        {!project && !loading && !selectedHistoryProject && activeTab === 'history' && (
          <div className="w-full flex flex-col items-center animate-fade-in">
            <div className="w-full mb-8 flex items-center gap-3">
              <HistoryIcon className="w-6 h-6 text-indigo-400" />
              <h2 className="text-2xl font-bold text-white">Project History</h2>
            </div>
            <HistoryList history={stats.history} onSelect={(p) => setSelectedHistoryProject(p)} />
          </div>
        )}

        {/* VIEW: Profile/Growth */}
        {!project && !loading && !selectedHistoryProject && activeTab === 'profile' && (
          <div className="w-full flex flex-col items-center animate-fade-in">
            <div className="w-full mb-8 flex items-center gap-3">
              <User className="w-6 h-6 text-purple-400" />
              <h2 className="text-2xl font-bold text-white">Your Growth</h2>
            </div>
            <LevelUpDashboard history={stats.history} user={user} />
          </div>
        )}

        {/* VIEW: Skills */}
        {!project && !loading && !selectedHistoryProject && activeTab === 'skills' && (
          <div className="w-full flex flex-col items-center animate-fade-in">
            <div className="w-full mb-8 flex items-center gap-3">
              <Gamepad2 className="w-6 h-6 text-green-400" />
              <h2 className="text-2xl font-bold text-white">Skill Tree</h2>
            </div>
            <SkillTree level={stats.level} unlockedSkills={stats.unlockedSkills} />
          </div>
        )}

        {/* VIEW: Interview Prep */}
        {!project && !loading && !selectedHistoryProject && activeTab === 'interview-prep' && (
          <div className="w-full flex flex-col items-center animate-fade-in">
            <div className="w-full mb-8 flex items-center gap-3">
              <Briefcase className="w-6 h-6 text-blue-400" />
              <h2 className="text-2xl font-bold text-white">Interview Prep</h2>
            </div>
            <InterviewPrep
              history={stats.history}
              onGenerateQuiz={handleGenerateJDQuiz}
              loading={loading}
            />
          </div>
        )}

        {/* VIEW: Selected History Details */}
        {selectedHistoryProject && (
          <div className="w-full flex flex-col items-center animate-fade-in-up">
            <button onClick={() => setSelectedHistoryProject(null)} className="self-start mb-6 flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><ArrowLeft className="w-4 h-4" /> Back to History</button>
            <ProjectCard project={selectedHistoryProject} onComplete={() => { }} isCompleted={true} readOnly={true} onReviewRequest={async () => ({} as CodeReview)} />
          </div>
        )}

      </main>
      <footer className="w-full text-center py-8 text-slate-600 text-sm mt-auto relative z-10"><p>© {new Date().getFullYear()} CodeSutra. Powered by ACE.</p></footer>
    </div>
  );
};

export default App;