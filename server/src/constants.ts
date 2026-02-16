export const INITIAL_WEAKNESS_PROFILE = {
  logicErrors: 0,
  edgeCases: 0,
  performance: 0,
  readability: 0,
  testing: 0,
};

export const INITIAL_STATS = {
  streak: 0,
  streakRisk: "low",
  graceTokens: 2,
  totalCompleted: 0,
  xp: 0,
  level: 1,
  skillIndex: 20,
  lastCompletedDate: null as string | null,
  weaknessProfile: INITIAL_WEAKNESS_PROFILE,
  unlockedSkills: [] as string[],
  badges: [] as unknown[],
};

export const XP_PER_LEVEL = 1000;

export const AVAILABLE_BADGES = [
  { id: "first_step", label: "Hello World", icon: "🌱", description: "Complete your first micro-project." },
  { id: "streak_3", label: "On Fire", icon: "🔥", description: "Reach a 3-day coding streak." },
  { id: "streak_7", label: "Unstoppable", icon: "🚀", description: "Reach a 7-day coding streak." },
  { id: "master_10", label: "Deca-Dev", icon: "💻", description: "Complete 10 total projects." },
  { id: "polyglot", label: "Polyglot", icon: "🌍", description: "Complete projects in 3 different languages." },
  { id: "interviewer", label: "Hired!", icon: "🤝", description: "Pass a Mock Interview session with >7 score." },
  { id: "refactor_king", label: "Clean Code", icon: "✨", description: "Score 10/10 on code readability." },
];
