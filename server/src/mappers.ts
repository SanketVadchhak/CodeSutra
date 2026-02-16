import { ProjectHistory } from "@prisma/client";
import { Stats } from "@prisma/client";

export function projectHistoryToProject(p: ProjectHistory) {
  return {
    id: p.id,
    title: p.title,
    description: p.description,
    difficulty: p.difficulty,
    language: p.language,
    starterCode: p.starterCode,
    testCases: Array.isArray(p.testCases) ? (p.testCases as string[]) : [],
    hints: Array.isArray(p.hints) ? (p.hints as string[]) : [],
    type: (p.type || "standard") as "standard" | "interview" | "arena" | "job-interview",
    constraints: Array.isArray(p.constraints) ? (p.constraints as string[]) : undefined,
    timeLimit: p.timeLimit ?? undefined,
    completedAt: p.completedAt ?? undefined,
    userCode: p.userCode ?? undefined,
    rating: p.rating ?? undefined,
    feedback: p.feedback ?? undefined,
    timestamp: Number(p.timestamp),
  };
}

export function statsToResponse(stats: Stats, history: ReturnType<typeof projectHistoryToProject>[]) {
  return {
    streak: stats.streak,
    streakRisk: stats.streakRisk,
    graceTokens: stats.graceTokens,
    totalCompleted: stats.totalCompleted,
    xp: stats.xp,
    level: stats.level,
    skillIndex: stats.skillIndex,
    lastCompletedDate: stats.lastCompletedDate,
    weaknessProfile: (stats.weaknessProfile as object) || {},
    unlockedSkills: stats.unlockedSkills,
    badges: (stats.badges as object[]) || [],
    history,
  };
}
