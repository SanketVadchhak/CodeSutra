import { Vibe, Badge, SkillNode, WeaknessProfile } from './types';
import {
  Zap, Brain, Briefcase, Palette, Wind, Wrench,
  Bug, GraduationCap, Coffee, Moon, PartyPopper, Flame
} from 'lucide-react';

export const VIBES: Vibe[] = [
  {
    id: 'speedy',
    emoji: '🚀',
    icon: Zap,
    label: 'Speedy',
    promptContext: 'Focus on algorithmic efficiency, Big O notation, and fast execution. Short, punchy optimization tasks.',
    color: 'bg-orange-500',
    textColor: 'text-orange-400',
    glowHex: '#fb923c' // Orange 400
  },
  {
    id: 'brainy',
    emoji: '🧠',
    icon: Brain,
    label: 'Brainy',
    promptContext: 'Focus on logic puzzles, data structures, recursion, or complex state management.',
    color: 'bg-purple-500',
    textColor: 'text-purple-400',
    glowHex: '#c084fc' // Purple 400
  },
  {
    id: 'interview',
    emoji: '💼',
    icon: Briefcase,
    label: 'Interview',
    promptContext: 'Simulate a FAANG interview. Strict constraints, time limit, no hints allowed initially. Focus on data structures.',
    color: 'bg-indigo-600',
    textColor: 'text-indigo-400',
    glowHex: '#38bdf8' // Sky 400 (Cyan-ish) for contrast
  },
  {
    id: 'creative',
    emoji: '🎨',
    icon: Palette,
    label: 'Creative',
    promptContext: 'Focus on generative art, CSS challenges, string manipulation for visuals, or ASCII art.',
    color: 'bg-pink-500',
    textColor: 'text-pink-400',
    glowHex: '#f472b6' // Pink 400
  },
  {
    id: 'zen',
    emoji: '🧘',
    icon: Wind,
    label: 'Zen',
    promptContext: 'Focus on code refactoring, cleaning, typing, or implementing a utility function elegantly.',
    color: 'bg-teal-500',
    textColor: 'text-teal-400',
    glowHex: '#2dd4bf' // Teal 400
  },
  {
    id: 'practical',
    emoji: '🛠️',
    icon: Wrench,
    label: 'Practical',
    promptContext: 'Focus on real-world utility functions, regex parsing, or data transformation useful in daily work.',
    color: 'bg-blue-500',
    textColor: 'text-blue-400',
    glowHex: '#60a5fa' // Blue 400
  },
  {
    id: 'chaos',
    emoji: '👾',
    icon: Bug,
    label: 'Chaos',
    promptContext: 'Focus on debugging, fixing broken code, or handling edge cases in a "buggy" function.',
    color: 'bg-red-500',
    textColor: 'text-red-400',
    glowHex: '#f87171' // Red 400
  },
  {
    id: 'scholarly',
    emoji: '🎓',
    icon: GraduationCap,
    label: 'Scholarly',
    promptContext: 'Academic, computer science theory, pointers, memory management, or textbook algorithms.',
    color: 'bg-yellow-600',
    textColor: 'text-yellow-400',
    glowHex: '#facc15' // Yellow 400
  },
  {
    id: 'lazy',
    emoji: '🦥',
    icon: Coffee,
    label: 'Lazy',
    promptContext: 'Extremely simple tasks. One-liners. "Don\'t make me think" coding. Focus on using built-in methods to do the work for you.',
    color: 'bg-green-400',
    textColor: 'text-green-400',
    glowHex: '#4ade80' // Green 400
  },
  {
    id: 'sleepy',
    emoji: '😴',
    icon: Moon,
    label: 'Sleepy',
    promptContext: 'Low cognitive load. Reading code, fixing simple typos, or writing comments. Relaxing, repetitive tasks.',
    color: 'bg-indigo-300',
    textColor: 'text-indigo-300',
    glowHex: '#a5b4fc' // Indigo 300
  },
  {
    id: 'fun',
    emoji: '🥳',
    icon: PartyPopper,
    label: 'Fun',
    promptContext: 'Focus on game mechanics, text-based games, simple animations, randomization, or emoji-based interaction.',
    color: 'bg-pink-400',
    textColor: 'text-pink-400',
    glowHex: '#f472b6' // Pink 400
  },
  {
    id: 'hardcore',
    emoji: '🔥',
    icon: Flame,
    label: 'Hardcore',
    promptContext: 'Low-level concepts, bitwise operations, memory simulation, or complex concurrency challenges.',
    color: 'bg-red-600',
    textColor: 'text-red-500',
    glowHex: '#ef4444' // Red 500
  }
];

export const INITIAL_WEAKNESS_PROFILE: WeaknessProfile = {
  logicErrors: 0,
  edgeCases: 0,
  performance: 0,
  readability: 0,
  testing: 0
};

export const INITIAL_STATS = {
  streak: 0,
  streakRisk: 'low' as const,
  graceTokens: 2,
  totalCompleted: 0,
  xp: 0,
  level: 1,
  skillIndex: 20, // Started at 20 as requested
  lastCompletedDate: null,
  history: [],
  badges: [],
  unlockedSkills: [],
  weaknessProfile: INITIAL_WEAKNESS_PROFILE
};

export const TECH_STACKS = [
  "JavaScript", "TypeScript", "Python", "React", "Node.js", "Vue", "Next.js", "Tailwind",
  "C", "C++", "Java", "C#", "Assembly", "Matlab", "R",
  "Swift", "Kotlin", "Dart", "Go", "Rust", "PHP", "Ruby", "SQL", "HTML/CSS"
];

// Map tech names to DevIcon class names
export const TECH_ICONS: Record<string, string> = {
  "JavaScript": "devicon-javascript-plain",
  "TypeScript": "devicon-typescript-plain",
  "Python": "devicon-python-plain",
  "React": "devicon-react-original",
  "Node.js": "devicon-nodejs-plain",
  "Vue": "devicon-vuejs-plain",
  "Next.js": "devicon-nextjs-plain",
  "Tailwind": "devicon-tailwindcss-plain",
  "C": "devicon-c-plain",
  "C++": "devicon-cplusplus-plain",
  "Java": "devicon-java-plain",
  "C#": "devicon-csharp-plain",
  "Assembly": "devicon-embeddedc-plain",
  "Matlab": "devicon-matlab-plain",
  "R": "devicon-r-plain",
  "Swift": "devicon-swift-plain",
  "Kotlin": "devicon-kotlin-plain",
  "Dart": "devicon-dart-plain",
  "Go": "devicon-go-original-wordmark",
  "Rust": "devicon-rust-plain",
  "PHP": "devicon-php-plain",
  "Ruby": "devicon-ruby-plain",
  "SQL": "devicon-mysql-plain",
  "HTML/CSS": "devicon-html5-plain"
};

// Map tech names to specific brand colors (Hex) for UI styling
export const TECH_COLORS: Record<string, string> = {
  "JavaScript": "#f0db4f",
  "TypeScript": "#007acc",
  "Python": "#3776ab",
  "React": "#61dafb",
  "Node.js": "#339933",
  "Vue": "#42b883",
  "Next.js": "#ffffff", // White/Black usually, handling carefully
  "Tailwind": "#38b2ac",
  "C": "#555555",
  "C++": "#00599c",
  "Java": "#007396",
  "C#": "#178600",
  "Assembly": "#6E4C13",
  "Matlab": "#e16737",
  "R": "#276dc3",
  "Swift": "#f05138",
  "Kotlin": "#7f52ff",
  "Dart": "#0175c2",
  "Go": "#00add8",
  "Rust": "#dea584",
  "PHP": "#777bb4",
  "Ruby": "#cc342d",
  "SQL": "#4479a1",
  "HTML/CSS": "#e34f26"
};

export const TECH_CATEGORIES = {
  frontend: ["JavaScript", "TypeScript", "React", "Vue", "Next.js", "Tailwind", "HTML/CSS", "Swift", "Kotlin", "Dart"],
  backend: ["Node.js", "Python", "Java", "C#", "Go", "Rust", "PHP", "Ruby", "SQL", "C", "C++"],
  data: ["Python", "R", "Matlab", "SQL"]
};

export const AVAILABLE_BADGES: Badge[] = [
  { id: 'first_step', label: 'Hello World', icon: '🌱', description: 'Complete your first micro-project.' },
  { id: 'streak_3', label: 'On Fire', icon: '🔥', description: 'Reach a 3-day coding streak.' },
  { id: 'streak_7', label: 'Unstoppable', icon: '🚀', description: 'Reach a 7-day coding streak.' },
  { id: 'master_10', label: 'Deca-Dev', icon: '💻', description: 'Complete 10 total projects.' },
  { id: 'polyglot', label: 'Polyglot', icon: '🌍', description: 'Complete projects in 3 different languages.' },
  { id: 'interviewer', label: 'Hired!', icon: '🤝', description: 'Pass a Mock Interview session with >7 score.' },
  { id: 'refactor_king', label: 'Clean Code', icon: '✨', description: 'Score 10/10 on code readability.' }
];

export const SKILL_TREE: SkillNode[] = [
  { id: 'basics', label: 'Fundamentals', description: 'Variables, Loops, Functions, and Control Flow', icon: '🧱', status: 'unlocked', requiredLevel: 1, category: 'Core' },
  { id: 'arrays', label: 'Data Structures I', description: 'Arrays, Objects, Maps, and Sets', icon: '🗃️', status: 'locked', requiredLevel: 2, category: 'Core' },
  { id: 'algo_1', label: 'Algorithms I', description: 'Sorting, Searching, and Big O', icon: '⚡', status: 'locked', requiredLevel: 3, category: 'Logic' },
  { id: 'oop', label: 'OOP Patterns', description: 'Classes, Inheritance, and Encapsulation', icon: '🏗️', status: 'locked', requiredLevel: 4, category: 'Design' },
  { id: 'async', label: 'Async Mastery', description: 'Promises, Async/Await, and Callbacks', icon: '⏳', status: 'locked', requiredLevel: 5, category: 'Advanced' },
  { id: 'trees', label: 'Trees & Graphs', description: 'DFS, BFS, Traversals, and Nodes', icon: '🌳', status: 'locked', requiredLevel: 7, category: 'Logic' },
  { id: 'sys_design', label: 'System Design', description: 'Scalability, Architecture, and DBs', icon: '📐', status: 'locked', requiredLevel: 10, category: 'Advanced' }
];

export const XP_PER_LEVEL = 1000;

export const DAILY_TIPS = [
  "Premature optimization is the root of all evil. Make it work, then make it fast.",
  "Code is like humor. When you have to explain it, it’s bad.",
  "Fix the cause, not the symptom.",
  "Deleted code is debugged code.",
  "Always code as if the guy who ends up maintaining your code will be a violent psychopath who knows where you live.",
  "Talk is cheap. Show me the code.",
  "Simplicity is the soul of efficiency.",
  "Make it work, make it right, make it fast.",
  "Don't worry if it doesn't work right. If everything did, you'd be out of a job.",
  "Java is to JavaScript what car is to Carpet.",
  "It works on my machine.",
  "First, solve the problem. Then, write the code."
];
